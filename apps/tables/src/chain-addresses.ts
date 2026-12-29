// Faithnet's contract addresses (chain 34348, contracts generation 5). The npm package no longer carries a chain's
// addresses, so the app keeps the ones it uses here; wrangler.toml states the ones the Worker's settings need.
export const CONTRACTS = {
  "chainId": 34348,
  "agentAccountFactory": "0x8FE0d95a9CC678E8e9a89A1164a061594Af49bef",
  "agentNameRegistry": "0x9BE6c96F198a7EDaE0Bb80c98A68EB76Cb85a4bC",
  "agentRegistryBase": "0xd6BD744c459F350FCf6A21B5CF8c4F43C92770dC",
  "agentRelationship": "0xa5556Adc4202c1d2dC826a66dBCDad3c50E11BB5",
  "allowedMethodsEnforcer": "0xd37fb3E8C74e2D3bed57fef089CF5DA676c5d596",
  "allowedTargetsEnforcer": "0xc06d148E6E993C229F6Ae9e979d07A988dF26fA4",
  "delegationManager": "0xce989BAc7A99F33d4101768F2B09AeA2a1358345",
  "entryPoint": "0x107060f796bdf2495C6Ce9074ED49fe785bfFE0b",
  "paymentEnforcer": "0xe34B69eeC41c7207De3053CBF90ae55F22A4CDD3",
  "paymentReceiptRegistry": "0x7F5f05C34d6A71f3Ae9DdB43eD3a70E1c2D17e9b",
  "permissionlessSubregistries": {
    "church": "0x3ac0e53487282C824155753E71561d3874250e09",
    "circle": "0xF9467AdB14501F3D67Dee9262b7Ff333C13C2b89",
    "me": "0xbfdBCdb1C8C3D6eBf2cA71e98Dd791a2f95E6421",
    "org": "0xe2Ede123F2cb00A808e1fE44FdBE498F9A4500D8",
    "registry": "0x7a56749DBE03AAF998868ACd5054bB9a85293eA4",
    "svc": "0xB31cc796C7c03fA512539bc5Cc375d84181D005C",
    "team": "0x59D0D9e041C7c32546341EC37Ab81C8E5403E773",
    "treasury": "0x65d3De43693BC4F17069Eef59ce2b8210a5B12cd",
    "workspace": "0x19F75059c506931622279fe9F02F09321Df7E025",
    "household": "0x3c881EB821b6d87B8341199d50DF11dd608a87ba"
  },
  "smartAgentPaymaster": "0x042797f43b78800C1Bd6F1a550222293D5Ce835F",
  "timestampEnforcer": "0x76dF0b72503277A1e3569D99Dd0087DCA54729BD",
  "valueEnforcer": "0xb422febc2015a531Aa8956c3f8d29cab506E7299",
  "digestBindingEnforcer": "0x283d25BeDB40e609959B5f8224Ba4afCe4D54884",
  "universalSignatureValidator": "0x325a3E9b40687d4Ef96Aa7637317739924598af1",
  "agentNameUniversalResolver": "0x56B6FBe849356a1D89d024DcA8abf74BF828bF4f",
  "agentProfileResolver": "0xc86d67D5ef2ed185e26a5f97f63e506CdA4e45C1"
} as const;
