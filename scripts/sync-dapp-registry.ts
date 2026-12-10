/**
 * Regenerate mezucate/dapp/src/contracts/registry.ts from Hardhat deployments.
 *
 * Usage (from mezucate root):
 *   pnpm sync:dapp-registry [network]           # dry-run
 *   pnpm sync:dapp-registry [network] --exec    # write registry
 *
 * Network defaults to `testnet`. Discovers every contracts/deployments/* network
 * that has a `.chainId` file and merges them into the registry (same pattern as
 * aurove `pnpm ops sync dapp-registry`).
 */
import fs from "node:fs";
import path from "node:path";

import { config as loadEnv } from "dotenv";
import { getAddress, isAddress, JsonRpcProvider } from "ethers";

type DeploymentContract = {
  address?: string;
  abi?: unknown[];
  deploymentBlock?: number;
  linkedData?: Record<string, unknown>;
  receipt?: {
    blockNumber?: number | string;
  };
};

type ContractInfo = {
  address?: string;
  abi: unknown[];
  deploymentBlock?: number;
  linkedData?: Record<string, unknown>;
};

type NetworkContractsByChainId = Record<number, Record<string, ContractInfo>>;

const HARDHAT_PROVIDER_CHAIN_ID = 31337;
const DEPLOYMENT_BLOCK_LOOKUP_CONCURRENCY = 4;

const MEZUCATE_ROOT = path.resolve(__dirname, "..");
const CONTRACTS_ROOT = path.join(MEZUCATE_ROOT, "contracts");
const DEPLOYMENTS_DIR = path.join(CONTRACTS_ROOT, "deployments");
const ARTIFACTS_DIR = path.join(CONTRACTS_ROOT, "artifacts");
const REGISTRY_PATH = path.join(MEZUCATE_ROOT, "dapp", "src", "contracts", "registry.ts");

// Prefer contracts/.env (deploy keys/RPCs), then mezucate root .env.
loadEnv({ path: path.join(CONTRACTS_ROOT, ".env") });
loadEnv({ path: path.join(MEZUCATE_ROOT, ".env") });

function log(message: string): void {
  console.log(`[mezucate-registry] ${message}`);
}

function hasFlag(args: string[], flag: string): boolean {
  return args.includes(flag);
}

function parseNetworkArg(args: string[]): string {
  const positional = args.find((arg) => !arg.startsWith("-"));
  const raw = positional || process.env.NETWORK || "testnet";
  if (raw === "hardhat") return "localhost";
  return raw;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function safeReadJson(filePath: string): unknown | null {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function collectArtifactFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) return [];
  const files: string[] = [];
  const queue = [dirPath];
  while (queue.length > 0) {
    const current = queue.pop();
    if (!current) continue;
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const absolutePath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        queue.push(absolutePath);
        continue;
      }
      if (entry.isFile() && entry.name.endsWith(".json") && !entry.name.endsWith(".dbg.json")) {
        files.push(absolutePath);
      }
    }
  }
  return files;
}

function getSourceContractMeta(
  sourcePath: string,
  contractName: string,
  sourceContentCache: Map<string, string | null>,
): { isAbstract: boolean; isLibrary: boolean } {
  const cached = sourceContentCache.get(sourcePath);
  const sourceContent =
    cached ?? (fs.existsSync(sourcePath) ? fs.readFileSync(sourcePath, "utf8") : null);
  if (!sourceContentCache.has(sourcePath)) {
    sourceContentCache.set(sourcePath, sourceContent);
  }
  if (!sourceContent) return { isAbstract: false, isLibrary: false };
  const escapedName = escapeRegex(contractName);
  return {
    isAbstract: new RegExp(`\\babstract\\s+contract\\s+${escapedName}\\b`).test(sourceContent),
    isLibrary: new RegExp(`\\blibrary\\s+${escapedName}\\b`).test(sourceContent),
  };
}

function readChainId(network: string): number | null {
  const chainIdFile = path.join(DEPLOYMENTS_DIR, network, ".chainId");
  if (!fs.existsSync(chainIdFile)) return null;
  const raw = fs.readFileSync(chainIdFile, "utf8").trim();
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) return null;
  return parsed;
}

function getDeploymentNetworks(): string[] {
  if (!fs.existsSync(DEPLOYMENTS_DIR)) return [];
  const networks: string[] = [];
  for (const entry of fs.readdirSync(DEPLOYMENTS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (readChainId(entry.name)) networks.push(entry.name);
  }
  return networks.sort((left, right) => left.localeCompare(right));
}

function buildNetworksByChainId(currentDeploymentNetwork: string): Record<number, string> {
  const discovered = getDeploymentNetworks();
  const preferred = [
    currentDeploymentNetwork,
    ...discovered.filter((network) => network !== currentDeploymentNetwork),
  ];
  const networkByChainId: Record<number, string> = {};
  for (const network of preferred) {
    const chainId = readChainId(network);
    if (!chainId) continue;
    const existingNetwork = networkByChainId[chainId];
    if (existingNetwork && existingNetwork !== network) {
      throw new Error(
        `Deployment networks "${existingNetwork}" and "${network}" both declare chain ID ${chainId}; refusing to choose one implicitly.`,
      );
    }
    networkByChainId[chainId] = network;
  }
  return networkByChainId;
}

function normalizeAddress(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "0x" || trimmed === "0x0") return undefined;
  return trimmed;
}

function normalizeDeploymentBlock(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isSafeInteger(parsed) && parsed >= 0) return parsed;
  }
  return undefined;
}

function readDeployments(network: string): Map<string, DeploymentContract> {
  const deployed = new Map<string, DeploymentContract>();
  const deploymentNetworkDir = path.join(DEPLOYMENTS_DIR, network);
  if (!fs.existsSync(deploymentNetworkDir)) return deployed;

  for (const entry of fs.readdirSync(deploymentNetworkDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
    const contractName = path.basename(entry.name, ".json");
    const parsed = safeReadJson(
      path.join(deploymentNetworkDir, entry.name),
    ) as DeploymentContract | null;
    if (!parsed) continue;

    const rawAddress = normalizeAddress(parsed.address);
    let address: string | undefined;
    if (rawAddress) {
      if (!isAddress(rawAddress)) {
        throw new Error(
          `Invalid address in ${path.join(deploymentNetworkDir, entry.name)}: ${rawAddress}`,
        );
      }
      address = getAddress(rawAddress);
    }
    const abi = Array.isArray(parsed.abi) ? parsed.abi : [];
    const deploymentBlock = normalizeDeploymentBlock(
      parsed.deploymentBlock ?? parsed.receipt?.blockNumber,
    );

    const record: DeploymentContract = { address, abi, deploymentBlock };
    if (
      parsed.linkedData &&
      typeof parsed.linkedData === "object" &&
      !Array.isArray(parsed.linkedData)
    ) {
      record.linkedData = parsed.linkedData;
    }
    deployed.set(contractName, record);
  }
  return deployed;
}

function collectArtifactContracts(): Record<
  string,
  { isAbstract: boolean; isLibrary: boolean; abi: unknown[] }
> {
  const contracts: Record<string, { isAbstract: boolean; isLibrary: boolean; abi: unknown[] }> =
    {};
  const sourceContentCache = new Map<string, string | null>();
  for (const artifactFile of collectArtifactFiles(ARTIFACTS_DIR)) {
    const parsed = safeReadJson(artifactFile) as {
      abi?: unknown;
      contractName?: unknown;
      sourceName?: unknown;
    } | null;
    if (!parsed || !Array.isArray(parsed.abi)) continue;

    const contractName =
      typeof parsed.contractName === "string" && parsed.contractName.length > 0
        ? parsed.contractName
        : path.basename(artifactFile, ".json");
    const normalizedPath = artifactFile.replace(/\\/g, "/");
    if (
      normalizedPath.includes("/interfaces/") ||
      normalizedPath.includes("/mocks/") ||
      normalizedPath.includes("/test/")
    ) {
      continue;
    }
    if (contractName.startsWith("I") || contractName.startsWith("Mock")) continue;

    const sourcePath =
      typeof parsed.sourceName === "string" && parsed.sourceName
        ? path.join(CONTRACTS_ROOT, parsed.sourceName)
        : "";
    const sourceMeta = sourcePath
      ? getSourceContractMeta(sourcePath, contractName, sourceContentCache)
      : { isAbstract: false, isLibrary: false };
    const pathLibraryHint = normalizedPath.includes("/libraries/");
    const isLibrary = pathLibraryHint || sourceMeta.isLibrary;
    const existing = contracts[contractName];
    contracts[contractName] = {
      isAbstract: Boolean(existing?.isAbstract || sourceMeta.isAbstract),
      isLibrary: Boolean(existing?.isLibrary || isLibrary),
      abi: existing?.abi.length ? existing.abi : parsed.abi,
    };
  }
  return contracts;
}

/**
 * Include deployed addresses and ABI-only exports (e.g. Campaign clones).
 * Skip abstract contracts / libraries from artifact metadata.
 */
function buildNetworkContracts(network: string): Record<string, ContractInfo> {
  const deployedContracts = readDeployments(network);
  const artifactContracts = collectArtifactContracts();
  const contractNames = new Set([...Object.keys(artifactContracts), ...deployedContracts.keys()]);
  const names = [...contractNames].sort((left, right) => left.localeCompare(right));
  const result: Record<string, ContractInfo> = {};

  for (const name of names) {
    const deployed = deployedContracts.get(name);
    if (!deployed) continue;

    const artifactInfo = artifactContracts[name];
    if (artifactInfo && (artifactInfo.isAbstract || artifactInfo.isLibrary)) continue;

    const abi = (artifactInfo?.abi.length ? artifactInfo.abi : deployed.abi) ?? [];
    if (abi.length === 0) continue;

    result[name] = {
      ...(deployed.address ? { address: deployed.address } : {}),
      abi,
      ...(deployed.deploymentBlock !== undefined
        ? { deploymentBlock: deployed.deploymentBlock }
        : {}),
      ...(deployed.linkedData ? { linkedData: deployed.linkedData } : {}),
    };
  }

  return result;
}

function readExistingRegistryBlocks(): Record<string, Record<string, ContractInfo>> {
  if (!fs.existsSync(REGISTRY_PATH)) return {};
  const source = fs.readFileSync(REGISTRY_PATH, "utf8");
  const byChain: Record<string, Record<string, ContractInfo>> = {};

  const chainBlocks = source.matchAll(/(\d+):\s*\{([\s\S]*?)\n  \},/g);
  for (const match of chainBlocks) {
    const chainId = match[1];
    const body = match[2];
    const contracts: Record<string, ContractInfo> = {};
    const contractBlocks = body.matchAll(
      /"([^"]+)":\s*\{([\s\S]*?)\n    \},/g,
    );
    for (const contractMatch of contractBlocks) {
      const name = contractMatch[1];
      const contractBody = contractMatch[2];
      const addressMatch = contractBody.match(/address:\s*"([^"]+)"/);
      const blockMatch = contractBody.match(/deploymentBlock:\s*(\d+)/);
      contracts[name] = {
        abi: [],
        ...(addressMatch ? { address: addressMatch[1] } : {}),
        ...(blockMatch ? { deploymentBlock: Number(blockMatch[1]) } : {}),
      };
    }
    byChain[chainId] = contracts;
  }
  return byChain;
}

function preserveExistingDeploymentBlocks(
  chainId: number,
  contracts: Record<string, ContractInfo>,
  existingRegistry: Record<string, Record<string, ContractInfo>>,
): void {
  const existingContracts = existingRegistry[String(chainId)] ?? {};
  for (const [contractName, contract] of Object.entries(contracts)) {
    if (contract.deploymentBlock !== undefined || !contract.address) continue;
    const existingContract = existingContracts[contractName];
    if (
      !existingContract?.address ||
      existingContract.address.toLowerCase() !== contract.address.toLowerCase()
    ) {
      continue;
    }
    const existingDeploymentBlock = Number(existingContract.deploymentBlock);
    if (Number.isSafeInteger(existingDeploymentBlock) && existingDeploymentBlock >= 0) {
      contract.deploymentBlock = existingDeploymentBlock;
    }
  }
}

function resolveRpcUrl(network: string): string {
  if (network === "localhost" || network === "hardhat") {
    return process.env.LOCALHOST_RPC_URL?.trim() || "http://127.0.0.1:8545";
  }
  if (network === "testnet") {
    return (
      process.env.MEZO_TESTNET_RPC_URL?.trim() ||
      process.env.TESTNET_RPC_URL?.trim() ||
      "https://rpc.test.mezo.org"
    );
  }
  return (
    process.env.MEZO_MAINNET_RPC_URL?.trim() ||
    process.env.MAINNET_RPC_URL?.trim() ||
    "https://rpc-internal.mezo.org"
  );
}

async function findDeploymentBlockByCode(
  provider: JsonRpcProvider,
  address: string,
  latestBlock: number,
): Promise<number> {
  const latestCode = await provider.getCode(address, latestBlock);
  if (!latestCode || latestCode === "0x") {
    throw new Error(`No contract code exists at ${address} in block ${latestBlock}.`);
  }

  let lowerBound = 0;
  let upperBound = latestBlock;
  let deploymentBlock = latestBlock;
  while (lowerBound <= upperBound) {
    const middleBlock = Math.floor((lowerBound + upperBound) / 2);
    const code = await provider.getCode(address, middleBlock);
    if (code && code !== "0x") {
      deploymentBlock = middleBlock;
      upperBound = middleBlock - 1;
    } else {
      lowerBound = middleBlock + 1;
    }
  }
  return deploymentBlock;
}

async function addMissingDeploymentBlocks(
  network: string,
  expectedChainId: number,
  contracts: Record<string, ContractInfo>,
  required: boolean,
): Promise<void> {
  const missingEntries = Object.entries(contracts).filter(
    ([, contract]) => contract.address && contract.deploymentBlock === undefined,
  );
  if (missingEntries.length === 0) return;

  const provider = new JsonRpcProvider(resolveRpcUrl(network));
  try {
    const providerNetwork = await provider.getNetwork();
    const actualChainId = Number(providerNetwork.chainId);
    if (actualChainId !== expectedChainId) {
      throw new Error(
        `Registry RPC chain mismatch for "${network}": expected ${expectedChainId}, received ${actualChainId}.`,
      );
    }
    const latestBlock = await provider.getBlockNumber();
    let nextIndex = 0;
    const lookupErrors: string[] = [];
    const workers = Array.from(
      { length: Math.min(DEPLOYMENT_BLOCK_LOOKUP_CONCURRENCY, missingEntries.length) },
      async () => {
        while (nextIndex < missingEntries.length) {
          const currentIndex = nextIndex;
          nextIndex += 1;
          const [contractName, contract] = missingEntries[currentIndex];
          if (!contract.address) continue;
          try {
            contract.deploymentBlock = await findDeploymentBlockByCode(
              provider,
              contract.address,
              latestBlock,
            );
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            lookupErrors.push(
              `Unable to resolve deployment block for ${contractName} (${contract.address}) on "${network}": ${message}`,
            );
          }
        }
      },
    );
    await Promise.all(workers);
    if (lookupErrors.length > 0) {
      throw new Error(lookupErrors.join("\n"));
    }
    log(
      `Resolved ${missingEntries.length} missing deployment block(s) from ${network} code history.`,
    );
  } catch (error) {
    if (required) throw error;
    const message = error instanceof Error ? error.message : String(error);
    log(
      `Skipping on-chain deployment block enrichment for non-target network "${network}": ${message}`,
    );
  } finally {
    await provider.destroy();
  }
}

function formatContractsObject(networkContractsByChainId: NetworkContractsByChainId): string {
  const lines = [
    "/**",
    " * This file is autogenerated by mezucate root sync scripts.",
    " * Do not edit manually.",
    " *",
    " *   pnpm sync:dapp-registry <network> --exec",
    " */",
    "",
    'import { GenericContractsDeclaration } from "./types";',
    "",
    "const contracts = {",
  ];

  const chainIds = Object.keys(networkContractsByChainId)
    .map((id) => Number(id))
    .sort((a, b) => a - b);

  for (const chainId of chainIds) {
    lines.push(`  ${chainId}: {`);
    const entries = Object.entries(networkContractsByChainId[chainId]);
    for (const [contractName, contractInfo] of entries) {
      lines.push(`    ${JSON.stringify(contractName)}: {`);
      if (contractInfo.address) lines.push(`      address: "${contractInfo.address}",`);
      if (contractInfo.deploymentBlock !== undefined) {
        lines.push(`      deploymentBlock: ${contractInfo.deploymentBlock},`);
      }
      if (contractInfo.linkedData) {
        lines.push(`      linkedData: ${JSON.stringify(contractInfo.linkedData)},`);
      }
      lines.push(`      abi: ${JSON.stringify(contractInfo.abi)},`);
      lines.push("    },");
    }
    lines.push("  },");
  }

  lines.push("} as const;");
  lines.push("");
  lines.push("export default contracts satisfies GenericContractsDeclaration;");
  lines.push("");
  return lines.join("\n");
}

export async function runSyncDappRegistry(networkArg?: string): Promise<NetworkContractsByChainId> {
  const network = networkArg || process.env.NETWORK || "testnet";
  const currentDeploymentNetwork = network === "hardhat" ? "localhost" : network;

  const targetChainId = readChainId(currentDeploymentNetwork);
  if (!targetChainId) {
    throw new Error(
      `No deployment chain ID found for requested network "${currentDeploymentNetwork}" under ${DEPLOYMENTS_DIR}. Refusing to sync another network's contracts. Deploy to the requested network first (e.g. pnpm --dir contracts deploy:${currentDeploymentNetwork}).`,
    );
  }

  const networkByChainId = buildNetworksByChainId(currentDeploymentNetwork);
  if (Object.keys(networkByChainId).length === 0) {
    throw new Error(`No deployment networks with .chainId found under ${DEPLOYMENTS_DIR}.`);
  }

  const existingRegistry = readExistingRegistryBlocks();
  const contractsByChainId: NetworkContractsByChainId = {};

  for (const [targetChainIdRaw, targetNetwork] of Object.entries(networkByChainId)) {
    const targetChainId = Number(targetChainIdRaw);
    const networkContracts = buildNetworkContracts(targetNetwork);
    preserveExistingDeploymentBlocks(targetChainId, networkContracts, existingRegistry);
    await addMissingDeploymentBlocks(
      targetNetwork,
      targetChainId,
      networkContracts,
      targetNetwork === currentDeploymentNetwork,
    );
    contractsByChainId[targetChainId] = networkContracts;
  }

  // Keep a previously checked-in localhost/hardhat fork registry when none is discovered.
  if (!contractsByChainId[HARDHAT_PROVIDER_CHAIN_ID] && existingRegistry[String(HARDHAT_PROVIDER_CHAIN_ID)]) {
    contractsByChainId[HARDHAT_PROVIDER_CHAIN_ID] = existingRegistry[String(HARDHAT_PROVIDER_CHAIN_ID)];
  }

  return contractsByChainId;
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (hasFlag(args, "--help") || hasFlag(args, "-h")) {
    console.log(`Usage:
  pnpm sync:dapp-registry [network]           Dry-run (print summary)
  pnpm sync:dapp-registry [network] --exec    Write dapp/src/contracts/registry.ts

Networks: testnet | mainnet | localhost (default: testnet)
`);
    return;
  }

  const network = parseNetworkArg(args);
  const exec = hasFlag(args, "--exec");
  const contractsByChainId = await runSyncDappRegistry(network);

  const summary = Object.entries(contractsByChainId).map(([chainId, contracts]) => {
    const names = Object.keys(contracts);
    const withAddress = names.filter((name) => contracts[name].address);
    const abiOnly = names.filter((name) => !contracts[name].address);
    return {
      chainId: Number(chainId),
      contracts: names.length,
      withAddress: withAddress.length,
      abiOnly: abiOnly.length,
      names,
    };
  });

  if (!exec) {
    log(`Dry-run for network=${network}. Pass --exec to write ${REGISTRY_PATH}`);
    console.log(JSON.stringify(summary, null, 2));
    return;
  }

  fs.mkdirSync(path.dirname(REGISTRY_PATH), { recursive: true });
  fs.writeFileSync(REGISTRY_PATH, formatContractsObject(contractsByChainId), "utf8");
  log(`Updated ${path.relative(MEZUCATE_ROOT, REGISTRY_PATH)} for network ${network}.`);
  console.log(JSON.stringify(summary, null, 2));
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
