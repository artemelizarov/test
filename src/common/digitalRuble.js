export const CABINET_URL = `${process.env.PUBLIC_URL || ""}/digital-ruble/index.html`;

const SESSION_KEYS = {
  dboToken: "dbo_access_token",
  absClientId: "dr_abs_client_id",
  absOrgId: "dr_abs_org_id",
  filialId: "dr_filial_id"
};

// Кабинет читает эти ключи из sessionStorage того же origin.
export function setCabinetSession(session = {}) {
  try {
    Object.keys(SESSION_KEYS).forEach(field => {
      const value = session[field];
      if (value) {
        sessionStorage.setItem(SESSION_KEYS[field], value);
      }
    });
  } catch (e) {
    // sessionStorage недоступен: кабинет откроется без предустановленной сессии
  }
}
