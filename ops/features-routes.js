      if (url.pathname === "/api/config" && request.method === "GET")
        return handleConfig(request, env);
      if (url.pathname === "/api/register" && request.method === "POST")
        return handleRegister(request, env);
      if (url.pathname === "/api/payment-claim" && request.method === "POST")
        return handlePaymentClaim(request, env);
      if (url.pathname === "/api/admin/password" && request.method === "POST")
        return handleAdminPassword(request, env);
      if (url.pathname === "/api/admin/backup" && request.method === "POST")
        return handleAdminBackup(request, env);
      if (url.pathname === "/api/admin/notifications" && request.method === "GET")
        return handleAdminNotifications(request, env);
      if (url.pathname === "/api/admin/notifications/seen" && request.method === "POST")
        return handleAdminSeen(request, env);
