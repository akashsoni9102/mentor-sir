import api from "../../services/api/client";

export async function inviteAdmin(email) {
  const response = await api.post("/admin/invitations", { email });
  return response.data?.data;
}

export async function beginMfaSetup() {
  const response = await api.post("/admin/mfa/setup");
  return response.data?.data;
}

export async function confirmMfaSetup(totpCode) {
  const response = await api.post("/admin/mfa/confirm", { totpCode });
  return response.data?.data;
}