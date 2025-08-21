export async function authenticateUser(username, password, role) {
  // Simple role-based authentication
  if (role === "admin" && username === "admin" && password === "admin") {
    return true;
  }
  if (role === "user" && username === "user" && password === "user") {
    return true;
  }
  return false;
}
