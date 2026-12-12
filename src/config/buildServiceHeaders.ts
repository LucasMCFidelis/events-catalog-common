export interface ServiceHeadersOptions {
  /** Cenário de mock (x-mock-scenario). Ignorado se vazio. */
  scenario?: string;
  /** Token puro, sem "Bearer ". Vira o header Authorization. */
  bearerToken?: string;
  /** Qualquer outro header. Valores undefined ou vazios são descartados. */
  extra?: Record<string, string | undefined>;
}

/** Monta os headers de uma chamada entre serviços, sem chaves vazias. */
export function buildServiceHeaders({
  scenario,
  bearerToken,
  extra,
}: ServiceHeadersOptions = {}): Record<string, string> {
  const candidates: Record<string, string | undefined> = {
    ...extra,
    Authorization: bearerToken ? `Bearer ${bearerToken}` : extra?.Authorization,
    "x-mock-scenario": scenario || extra?.["x-mock-scenario"],
  };

  return Object.fromEntries(
    Object.entries(candidates).filter(
      (entry): entry is [string, string] => Boolean(entry[1])
    )
  );
}