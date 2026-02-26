<template>
  <div class="q-pa-md">
    <!-- Loading -->
    <div v-if="loading" class="flex flex-center q-pa-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <!-- Job Details -->
    <q-card v-else-if="job" class="q-ma-md" style="max-width: 800px; margin: 0 auto;">
      <q-card-section>
        <div class="text-h4 q-mb-sm">{{ job.title }}</div>
        <q-chip color="primary" text-color="white">
          ID: {{ job.id }}
        </q-chip>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <div class="text-h6 q-mb-md">Descrição</div>
        <div class="text-body1" style="white-space: pre-line; line-height: 1.6;">
          {{ job.description }}
        </div>
      </q-card-section>

      <q-separator />

      <q-card-actions align="center" class="q-pa-md">
        <q-btn 
          color="primary" 
          label="Candidatar-se" 
          icon="send"
          size="lg"
          unelevated
          class="full-width"
          :to="`/candidate/${job.id}`"
        />
      </q-card-actions>
    </q-card>

    <!-- Error -->
    <q-card v-else class="q-ma-md">
      <q-card-section class="text-center">
        <q-icon name="error" size="3em" color="negative" />
        <div class="text-h6 q-mt-md">Erro ao carregar vaga</div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script>
export default {
  name: 'JobDetails',
  
  data() {
    return {
      job: null,
      loading: true
    };
  },

  mounted() {
    this.fetchJob();
  },

  methods: {
    async fetchJob() {
      this.loading = true;
      
      try {
        // Substitua pela URL da sua API
        const response = await fetch('http://localhost:3000/jobs/123');
        const data = await response.json();
        this.job = data;
      } catch (error) {
        console.error('Erro ao buscar vaga:', error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>