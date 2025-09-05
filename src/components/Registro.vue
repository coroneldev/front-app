<template>
  <div class="hello pt-4">
    <div class="row">
      <div class="col-md-2">

      </div>
      <div class="col-md-8">
        <div class="card mt-4">
          <h2 class="card-header fw-normal text-center" style="background-color:#f7f7f7;">REGISTRO</h2>
          <div class="card-body">

            <div v-if="this.mensajeExitoso != ''" class="alert alert-success" role="alert">
              {{ mensajeExitoso }}
            </div>
            <div v-if="this.mensajeError != ''" class="alert alert-danger" role="alert">
              {{ mensajeError }}
            </div>

            <p class="fw-bold text-center">Datos personales</p>

            <div class="row">
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Nombres *</label>
                  <input type="text" class="form-control" v-model="usuario.nombres" placeholder="">
                </div>
              </div>
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Apellido Paterno</label>
                  <input type="text" class="form-control" v-model="usuario.apellido_paterno" placeholder="">
                </div>
              </div>
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Apellido Materno</label>
                  <input type="text" class="form-control" v-model="usuario.apellido_materno" placeholder="">
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Cédula de Identidad *</label>
                  <input type="text" class="form-control" v-model="usuario.cedula_identidad" placeholder="">
                  <div id="cedulaIdentidadHelpBlock" class="form-text">
                    Ejemplo: 123456
                  </div>
                </div>
              </div>
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Expedición *</label>
                  <select class="form-select" v-model="usuario.expedicion_ci">
                    <option selected>Seleccione expedición</option>
                    <option value="LP">LA PAZ</option>
                    <option value="OR">ORURO</option>
                    <option value="PT">POTOSÍ</option>
                    <option value="CB">COCHABAMBA</option>
                    <option value="SC">SANTA CRUZ</option>
                    <option value="BN">BENI</option>
                    <option value="PA">PANDO</option>
                    <option value="TJ">TARIJA</option>
                    <option value="CH">CHUQUISACA</option>
                  </select>
                </div>
              </div>
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Fecha de Nacimiento *</label>
                  <input type="text" class="form-control" v-model="usuario.fecha_nacimiento" placeholder="">
                  <div id="passwordHelpBlock" class="form-text">
                    Formato: YYYY-MM-DD
                  </div>
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Sexo *</label>
                  <select class="form-select" v-model="usuario.sexo">
                    <option selected>Seleccione sexo</option>
                    <option value="MASCULINO">MASCULINO</option>
                    <option value="FEMENINO">FEMENINO</option>
                  </select>
                </div>
              </div>
              <div class="col-md-4">
                <div class="mb-3">
                  <label class="form-label">Celular (con Whatsapp) *</label>
                  <input type="text" class="form-control" v-model="usuario.celular" placeholder="">
                </div>
              </div>
            </div>

            <hr>

            <p class="fw-bold text-center">Datos para ingresar</p>

            <div class="row">
              <div class="col-md-6">
                <div class="mb-3">
                  <label class="form-label">Correo Electrónico *</label>
                  <input type="text" class="form-control" v-model="usuario.email" placeholder="nombre@example.com">
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <label class="form-label">Contraseña *</label>
                  <input type="password" class="form-control" v-model="usuario.password" placeholder="">
                </div>
              </div>
            </div>

            <div class="row">
              <div class="col-md-12 text-center">
                <a type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#staticBackdropRegistrarme">Registrarme</a>
              </div>
            </div>

          </div>
        </div>
      </div>
      <div class="col-md-2">
        
      </div>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="staticBackdropRegistrarme" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h1 class="modal-title fs-5" id="exampleModalLabel">Registro</h1>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" id="close"></button>
          </div>
          <div class="modal-body">
            ¿Está seguro de registrarse?
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
            <button type="button" class="btn btn-primary" @click="onGuardar()">Si, Registrarme</button>
          </div>
        </div>
      </div>
    </div>
  
  </div>
</template>

<script lang="ts">
import { ref, defineComponent } from 'vue';
import UsuarioService from "@/services/usuario.service";
import Usuario from "@/models/usuario";

export default defineComponent({
  name: 'registro',
  data () {
    return {
      usuario: {} as Usuario,
      alert: ref(false),
      mensajeExitoso: '',
      mensajeError: ''
    }
  },
  methods: {
    onModal() {
      this.alert = true;
    },
    onGuardar() {
      let data = {
        nombres: this.usuario.nombres,
        apellido_paterno: this.usuario.apellido_paterno,
        apellido_materno: this.usuario.apellido_materno,
        cedula_identidad: this.usuario.cedula_identidad,
        expedicion_ci: this.usuario.expedicion_ci,
        fecha_nacimiento: this.usuario.fecha_nacimiento,
        sexo: this.usuario.sexo,
        celular: this.usuario.celular,
        email: this.usuario.email,
        password: this.usuario.password
      };

      this.mensajeExitoso = '';
      this.mensajeError = '';

      UsuarioService.create(data)
        .then((response: any) => {
          if(response.data.status == true) {
            this.usuario = response.data.data;
            this.mensajeExitoso = response.data.message;
            this.usuario = {} as Usuario;

            const myModal = document.getElementById('close')
            myModal?.click();
          }
          else{
            this.mensajeError = response.data.message;
            console.log(response.data)
          }
        })
        .catch((e: Error) => {
          console.log(e);
        });
    }
  },
});
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
