import Cookies from "js-cookie";

export default Cookies.withAttributes({
  expires: 365,
  sameSite: "Lax",
  secure: window.location.protocol === "https:",
});
