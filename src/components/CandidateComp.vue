<template>
  <div class="q-pa-md">
    <q-card style="max-width: 800px; margin: 0 auto;">
      <q-card-section>
        <div class="text-h5 q-mb-sm">Candidatar-se à Vaga</div>
        <div class="text-subtitle2 text-grey-7">ID da Vaga: {{ jobId }}</div>
      </q-card-section>

      <q-separator />

      <q-form @submit="submitApplication">
        <q-card-section>
          <!-- Nome Completo -->
          <q-input
            v-model="form.full_name"
            label="Nome Completo *"
            outlined
            :rules="[val => !!val || 'Nome é obrigatório']"
            class="q-mb-md"
          />

          <!-- Experiência Profissional -->
          <q-input
            v-model="form.professional_experience"
            label="Experiência Profissional *"
            outlined
            type="textarea"
            rows="6"
            :rules="[val => !!val || 'Experiência profissional é obrigatória']"
            hint="Descreva sua experiência profissional relevante"
            class="q-mb-md"
          />

          <!-- Competências -->
          <q-input
            v-model="form.skills"
            label="Competências / Skills *"
            type="textarea"
            rows="4"
            outlined
            :rules="[val => !!val || 'Competências são obrigatórias']"
            hint="Ex: php, laravel, vue js, node js, mysql"
            class="q-mb-md"
          />
        </q-card-section>

        <q-separator />

        <q-card-actions align="right" class="q-pa-md">
          <q-btn 
            flat 
            label="Cancelar" 
            color="grey-7" 
            @click="cancel"
          />
          <q-btn 
            type="submit"
            label="Enviar Candidatura" 
            color="primary"
            icon="send"
            unelevated
            :loading="loading"
          />
        </q-card-actions>
      </q-form>
    </q-card>

    <!-- Success Dialog -->
    <q-dialog v-model="showSuccess">
      <q-card style="min-width: 350px;">
        <q-card-section class="text-center">
          <q-icon name="check_circle" size="4em" color="positive" />
          <div class="text-h6 q-mt-md">Candidatura Enviada!</div>
          <div class="text-grey-7 q-mt-sm">Sua candidatura foi enviada com sucesso.</div>
        </q-card-section>
        <q-card-actions align="center">
          <q-btn flat label="OK" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import axios from 'axios';
import Swal from 'sweetalert2';
export default {
  name: 'JobApplicationForm',

  data() {
    return {
      jobId: null,
      form: {
        full_name: '',
        professional_experience: '',
        skills: '',
        job_id: ''
      },
      loading: false,
      showSuccess: false
    };
  },

  mounted() {
    // Obtém o ID da vaga da URL
    this.jobId = this.$route.params.id || '123';
    this.form.job_id = this.jobId;
  },

  methods: {
    async submitApplication() {
      this.loading = true;
      console.log('Enviando candidatura:', this.form.full_name);

      try {
        const response = await axios.post('http://localhost:3000/candidates', this.form);
        

        // if (!response.ok) {
        //   throw new Error('Erro ao enviar candidatura');
        // }

        const result = await response.data;
        console.log('Candidatura enviada:', result);

        // this.showSuccess = true;
        await Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Candidatura enviada com sucesso!",
            showConfirmButton: false,
            timer: 1500
        });
        this.resetForm();


      } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Server Error!",
        });
        console.error('Erro:', error);
        

      } finally {
        this.loading = false;
      }
    },

    resetForm() {
      this.form = {
        full_name: '',
        professional_experience: '',
        skills: '',
        job_id: this.jobId
      };
    },

    cancel() {
      this.$router.go(-1);
      // Ou: this.$emit('cancel');
    }
  }
};
</script>

<style scoped>
.q-card {
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
}
</style>