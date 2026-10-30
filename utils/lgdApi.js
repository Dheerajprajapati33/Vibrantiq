const BASE_URL = "https://india-lgd-index-api.vercel.app/v1";

let cachedStates = null;

/**
 * Fetch all Indian states and union territories.
 * Returns array of { code: string, name: string } sorted alphabetically.
 */
export async function fetchStates() {
  if (cachedStates && cachedStates.length > 0) {
    return cachedStates;
  }
  try {
    const res = await fetch(`${BASE_URL}/states`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json?.success && Array.isArray(json?.data)) {
      cachedStates = json.data
        .map((item) => ({
          code: String(item.code),
          name: item.name,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
      return cachedStates;
    }
    return [];
  } catch (error) {
    console.error("Error fetching LGD states:", error);
    return [];
  }
}

/**
 * Fetch all districts of a specific state by state LGD code.
 * @param {string|number} stateCode - LGD state code (e.g. "9" for UP, "18" for Assam)
 * Returns array of { code: string, name: string, state_code: string } sorted alphabetically.
 */
export async function fetchDistricts(stateCode) {
  if (!stateCode) return [];
  try {
    const res = await fetch(`${BASE_URL}/districts?state=${encodeURIComponent(stateCode)}`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json?.success && Array.isArray(json?.data)) {
      return json.data
        .map((item) => ({
          code: String(item.code),
          name: item.name,
          state_code: String(item.state_code),
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
    }
    return [];
  } catch (error) {
    console.error("Error fetching LGD districts:", error);
    return [];
  }
}

/**
 * Fetch all subdistricts (tehsils/taluks) of a specific district by district LGD code.
 * @param {string|number} districtCode - LGD district code (e.g. "118" for Agra)
 * Returns array of { code: string, name: string, district_code: string } sorted alphabetically.
 */
export async function fetchSubdistricts(districtCode) {
  if (!districtCode) return [];
  try {
    const res = await fetch(`${BASE_URL}/subdistricts?district=${encodeURIComponent(districtCode)}`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json?.success && Array.isArray(json?.data)) {
      return json.data
        .map((item) => ({
          code: String(item.code),
          name: item.name,
          district_code: String(item.district_code),
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
    }
    return [];
  } catch (error) {
    console.error("Error fetching LGD subdistricts/tehsils:", error);
    return [];
  }
}

