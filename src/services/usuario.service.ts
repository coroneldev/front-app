import http from "@/http-common";

class UsuarioService {

  create(data: any): Promise<any> {
    return http.post("/api/usuarios-portal", data);
  }

}

export default new UsuarioService();