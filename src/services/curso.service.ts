import http from "@/http-common";

class CursoService {

  getAll(): Promise<any> {
    return http.get("/api/cursos-portal");
  }

  get(id: any): Promise<any> {
    return http.get(`/api/cursos-portal/${id}`);
  }

}

export default new CursoService();