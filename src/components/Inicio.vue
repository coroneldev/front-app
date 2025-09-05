<template>
  <div class="hello pt-4">
    <!-- <h1>Inicio</h1> -->

    <div id="myCarousel" class="carousel slide mb-6" data-bs-ride="carousel">
      <div class="carousel-indicators">
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="3" aria-label="Slide 4"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="4" aria-label="Slide 5"></button>
        <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="5" aria-label="Slide 6"></button>
      </div>
      <div class="carousel-inner">
        <div class="carousel-item active">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel1.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption text-start">
              <h1><span class="badge bg-primary opacity-75">Example headline.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the first slide of the carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Sign up today</a></p> -->
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel2.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption">
              <h1><span class="badge bg-primary opacity-75">Another example headline.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the second slide of the carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Learn more</a></p> -->
            </div>
          </div>
        </div>
        <div class="carousel-item">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel3.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption text-end">
              <h1><span class="badge bg-primary opacity-75">One more for good measure.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the third slide of this carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Browse gallery</a></p> -->
            </div>
          </div>
        </div>

        <div class="carousel-item">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel4.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption text-end">
              <h1><span class="badge bg-primary opacity-75">One more for good measure.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the third slide of this carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Browse gallery</a></p> -->
            </div>
          </div>
        </div>

        <div class="carousel-item">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel5.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption text-end">
              <h1><span class="badge bg-primary opacity-75">One more for good measure.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the third slide of this carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Browse gallery</a></p> -->
            </div>
          </div>
        </div>

        <div class="carousel-item">
          <!-- <svg class="bd-placeholder-img" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <img src="@/assets/carrusel6.jpeg" class="d-block w-100" alt="...">
          <div class="container">
            <div class="carousel-caption text-end">
              <h1><span class="badge bg-primary opacity-75">One more for good measure.</span></h1>
              <p><span class="badge bg-primary opacity-75">Some representative placeholder content for the third slide of this carousel.</span></p>
              <!-- <p><a class="btn btn-lg btn-primary" href="#">Browse gallery</a></p> -->
            </div>
          </div>
        </div>

      </div>


      <button class="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
    

    <hr class="featurette-divider">

    <div class="container marketing py-5">

      <div class="row">
        <div class="col-lg-12 text-center">
          <p class="fs-1 fw-bold">Estudia y crece:</p>
        </div>
      </div>

      <div class="row">
        <div class="col-lg-4 text-center">
          <i class="bi bi-award-fill" style="font-size:100px"></i>
          <!-- <svg class="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <h3 class="fw-normal">Experiencia</h3>
          <p>Adquiere nuevos conocimientos y habilidades de diversas formas desde clases en vivo y virtual</p>
          <!-- <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p> -->
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <i class="bi bi-person-workspace" style="font-size:100px"></i>
          <!-- <svg class="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <h3 class="fw-normal">Práctica</h3>
          <p>Demostrar tus conocimientos es una parte fundamental del aprendizaje, con cuestionarios y evaluaciones</p>
          <!-- <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p> -->
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <i class="bi bi-journal-bookmark-fill" style="font-size:100px"></i>
          <!-- <svg class="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-color)"/></svg> -->
          <h3 class="fw-normal">Estudia</h3>
          <p>Transforma tu forma de pensar, aplica inmediatamente tus nuevas habilidades en el mundo real</p>
          <!-- <p><a class="btn btn-secondary" href="#">View details &raquo;</a></p> -->
        </div><!-- /.col-lg-4 -->
      </div><!-- /.row -->

    </div>

    <hr class="featurette-divider">

    <div class="container marketing py-5">

      <div class="row">
        <div class="col-lg-12 text-center">
          <p class="fs-1 fw-bold">Capacitación en:</p>
        </div>
      </div>
    
      <div class="row">
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h3 class="fw-normal">Oratoria Y Liderazgo</h3>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h2 class="fw-normal">Inglés</h2>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h2 class="fw-normal">Programación</h2>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
      </div>

      <div class="row mt-5">
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h2 class="fw-normal">Computación Y Ofimática</h2>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h2 class="fw-normal">Robótica</h2>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
        <div class="col-lg-4 text-center">
          <div class="card border-light" style="background-color:#f7f7f7;">
            <div class="card-header">
              <h2 class="fw-normal">Nilevación Escolar</h2>
            </div>
            <div class="card-body">
              <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            </div>
          </div>
        </div><!-- /.col-lg-4 -->
      </div>
      

      


      <!-- <hr class="featurette-divider">

      <div class="row featurette">
        <div class="col-md-7">
          <h2 class="featurette-heading fw-normal lh-1">First featurette heading. <span class="text-body-secondary">It’ll blow your mind.</span></h2>
          <p class="lead">Some great placeholder content for the first featurette here. Imagine some exciting prose here.</p>
        </div>
        <div class="col-md-5">
          <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-bg)"/><text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em">500x500</text></svg>
        </div>
      </div>

      <hr class="featurette-divider">

      <div class="row featurette">
        <div class="col-md-7 order-md-2">
          <h2 class="featurette-heading fw-normal lh-1">Oh yeah, it’s that good. <span class="text-body-secondary">See for yourself.</span></h2>
          <p class="lead">Another featurette? Of course. More placeholder content here to give you an idea of how this layout would work with some actual real-world content in place.</p>
        </div>
        <div class="col-md-5 order-md-1">
          <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-bg)"/><text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em">500x500</text></svg>
        </div>
      </div>

      <hr class="featurette-divider">

      <div class="row featurette">
        <div class="col-md-7">
          <h2 class="featurette-heading fw-normal lh-1">And lastly, this one. <span class="text-body-secondary">Checkmate.</span></h2>
          <p class="lead">And yes, this is the last block of representative placeholder content. Again, not really intended to be actually read, simply here to give you a better view of what this would look like with some actual content. Your content.</p>
        </div>
        <div class="col-md-5">
          <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-bg)"/><text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em">500x500</text></svg>
        </div>
      </div> -->

    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'inicio',
  
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
