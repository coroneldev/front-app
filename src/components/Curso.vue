<template>
  <div class="hello pt-4">
    <h1>Cursos</h1>

    <div class="row">
      <div class="col-lg-2">

      </div>

      <div class="col-lg-8">

        <hr class="featurette-divider">

          <div v-for="(curso, index) in cursos" :key="index">
            <div class="row featurette">
              <div class="col-lg-7">
                <h2 class="fw-normal text-center"> {{ curso.nombre }}</h2>
                <p class="lead"> {{ curso.detalle }} </p>
                <!-- <p class="lead" v-html="curso.detalle"></p> -->
                <p class="my-1"><span class="fw-bold">Modalidad:</span> {{ curso.modalidad }} </p>
                <p class="my-1"><span class="fw-bold">Fecha Inicio:</span> {{ curso.fecha_inicio }} </p>
                <p class="my-1"><span class="fw-bold">Fecha Fin:</span> {{ curso.fecha_fin }} </p>
                <p class="my-1"><span class="fw-bold">Horarios:</span> {{ curso.horario }} </p>
                <!-- <p class="my-1"><span class="fw-bold">Horarios:</span> De {{ curso.hora_inicio }} a {{ curso.hora_fin }}</p> -->
                <p class="my-1"><span class="fw-bold">Costo:</span> Bs. {{ curso.costo }} </p>
                <p class="my-1 text-danger"><span class="fw-bold">Fecha límite de inscripción:</span> {{ curso.fecha_limite }} </p>
              </div>
              <div class="col-lg-5">
                <img
                  :src="curso.imagen"
                  style="height: 300px; width: 300px;"
                />
                <!-- <svg class="bd-placeholder-img bd-placeholder-img-lg featurette-image img-fluid mx-auto" width="500" height="500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder: 500x500" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-bg)"/><text x="50%" y="50%" fill="var(--bs-secondary-color)" dy=".3em">500x500</text></svg> -->
              </div>
            </div>

            <hr class="featurette-divider">
          </div>

      </div>

      <div class="col-lg-2">

      </div>
    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import CursoService from "@/services/curso.service";
import Curso from "@/models/curso";
import http from "@/http-common";

export default defineComponent({
  name: 'curso',
  
  data() {
    return {
      cursos: [] as Curso[],
      cursosAux: [] as Curso[],
      urlImagen: ''
    };
  },

  methods: {
    listarCurso() {
      this.cursos = [];
      CursoService.getAll()
        .then((response: any) => {
          if(response.data.status == true) {
            // this.cursos = response.data.data;
            this.obtenerCursosRutaImagen(response.data.data);
          }
          else{
            console.log(response.data.data);
          }
        })
        .catch((e: Error) => {
          console.log(e);
        });
    },
    obtenerCursosRutaImagen(listaCursos: Curso[]) {
      for(let lista of listaCursos) {
        lista.imagen = http.defaults.baseURL + '/storage/' + lista.imagen.replace('public/','');
        this.cursos.push(lista);
        console.log('cursos', this.cursos)
      } 
    }

    // obtenerImagen(imagen: string ) {console.log('iamgen', imagen)
    //   this.urlImagen = http.defaults.baseURL + '/storage/' + imagen.replace('public/','');
    //   console.log('this.urlImagem ',this.urlImagen )
    //   return this.urlImagen;
    // }
  },
  mounted() {
    this.listarCurso();
  }
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
