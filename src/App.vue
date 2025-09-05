<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark fixed-top" style="background-color: #042880;">
      <div class="container-fluid">
        <router-link class="navbar-brand" to="/">
          <img src="@/assets/logo-artec.jpg" alt="Logo" width="45" height="45">
          <span class="ms-2 fw-bold fs-3">ARTE & TECNOLOGÍAS</span>
        </router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
          MENÚ <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
          <ul class="navbar-nav ms-auto mb-2 mb-md-0 fs-6">
            <li class="nav-item">
              <router-link class="nav-link fw-bold" to="/" active-class="active">Inicio</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold" to="cursos" active-class="active">Cursos</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold" to="quienes-somos" active-class="active">Quienes Somos</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link fw-bold" to="contacto" active-class="active">Contacto</router-link>
            </li>
          </ul>
          <form class="d-flex" role="search">
            <router-link class="btn btn-outline-warning ms-2" to="registro">Registrarme</router-link>
            <a href="http://localhost:8080" class="btn btn-outline-warning ms-2">Ingresar</a>
            <!-- <router-link class="btn btn-outline-warning ms-2" to="ingresar">Ingresar</router-link> -->
            <!-- <button class="btn btn-outline-light ms-2" type="submit">Registrarme</button>
            <button class="btn btn-outline-light ms-2" type="submit">Ingresar</button> -->
          </form>
        </div>
      </div>
    </nav>

    <div class="container-fluid mt-5">
      <router-view />
    </div>

    <hr class="featurette-divider">

    <!-- Footer-->
    <footer class="footer text-center text-white" style="background-color: #042880;">
      <div class="container">
        <div class="row pt-5 pb-5">
          <!-- Footer Location-->
          <div class="col-lg-4">
              <h4 class="text-uppercase mb-4">Dirección</h4>
              <p class="lead mb-0">
                Av. Cívica (Alonso Ibañez) #3031, Z. Huayna Potosí 2da sección, El Alto.
                <br />
                <br />
                Celular: 76742009
                <br />
                Correo: artecbo.info@gmail.com
              </p>
          </div>
          <!-- Footer Social Icons-->
          <div class="col-lg-4">
              <h4 class="text-uppercase mb-4">Nuestras redes</h4>
              <a class="btn btn-outline-light btn-social mx-1" target="_blank" href="https://www.facebook.com/arte.tecnologia.bo">
                <i class="bi bi-facebook"></i>
              </a>
              <a class="btn btn-outline-light btn-social mx-1" target="_blank" href="https://www.youtube.com/channel/UCMhacPk2vDlv28Vq7GH5lsA">
                <i class="bi bi-youtube"></i>
              </a>
              <a class="btn btn-outline-light btn-social mx-1" target="_blank" href="https://www.tiktok.com/@arte.tecnologia">
                <i class="bi bi-tiktok"></i>
              </a>
              <a class="btn btn-outline-light btn-social mx-1" target="_blank" href="https://artec-bo.github.io/">
                <i class="bi bi-github"></i>
              </a>
          </div>
          <!-- Footer About Text-->
          <div class="col-lg-4">
              <h4 class="text-uppercase mb-4">Estudia y crece</h4>
              <p class="lead mb-0">
                Transformando mentes, inspirando innovación en El Alto <i class="bi bi-sun-fill"></i>
              </p>
          </div>
        </div>
      </div>
    </footer>
    
    <!-- Copyright Section-->
    <div class="copyright py-4 text-center text-white" style="background-color: #1a252f;">
      <div class="container"><small>Copyright &copy; ARTEC 2024</small></div>
    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "App",
});
</script>
