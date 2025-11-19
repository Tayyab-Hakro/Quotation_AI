import { useEffect, useState } from "react";
import Cookies from "js-cookie";

function useIsAdminLoggedIn() {
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    const token = Cookies.get("admintoken");
    setIsAdmin(!!token); // true if token exists, false if not
  }, []);

  return isAdmin;
}

export default useIsAdminLoggedIn;
