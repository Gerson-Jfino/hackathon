<template>
  <div class="q-pa-md">
    <div style="max-width: 1200px; margin: 0 auto;">
      
      <!-- Valid Candidates Section -->
      <div class="q-mb-xl">
        <div class="text-h5 q-mb-md">
          <q-icon name="check_circle" color="positive" size="sm" class="q-mr-sm" />
          Candidatos Válidos
          <q-chip color="positive" text-color="white" class="q-ml-sm" v-if="evaluatedCandidates.valids">
            {{ evaluatedCandidates.valids.length }}
          </q-chip>
        </div>

        <q-list bordered separator v-if="evaluatedCandidates.valids">
          <q-expansion-item
            v-for="(candidate, index) in evaluatedCandidates.valids"
            :key="'valid-' + index"
            expand-separator
            :label="candidate.full_name"
            :caption="candidate.job_title"
            header-class="bg-white"
          >
            <template v-slot:header>
              <q-item-section avatar>
                <q-avatar color="positive" text-color="white" icon="person" />
              </q-item-section>

              <q-item-section>
                <q-item-label class="text-weight-bold">{{ candidate.full_name }}</q-item-label>
                <q-item-label caption>VAGA: {{ candidate.job_title }}</q-item-label>
              </q-item-section>

              <q-item-section side>
                <q-chip 
                  :color="getRecommendationColor(candidate.recommendation)" 
                  text-color="white"
                  size="sm"
                >
                  {{ candidate.recommendation }}
                </q-chip>
              </q-item-section>
            </template>

            <q-card flat bordered>
              <q-card-section>
                
                <!-- Experience Evaluation -->
                <div class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold q-mb-sm">
                    <q-icon name="work" color="primary" class="q-mr-xs" />
                    Avaliação de Experiência
                  </div>
                  <div class="text-body2 text-grey-8">
                    {{ candidate.experience_evaluation }}
                  </div>
                </div>

                <q-separator class="q-my-md" />

                <!-- Strengths -->
                <div v-if="candidate.strengths.length > 0" class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold text-positive q-mb-sm">
                    <q-icon name="thumb_up" color="positive" class="q-mr-xs" />
                    Pontos Fortes ({{ candidate.strengths.length }})
                  </div>
                  <q-list dense>
                    <q-item v-for="(strength, sIndex) in candidate.strengths" :key="sIndex">
                      <q-item-section>
                        <q-item-label class="text-weight-medium">{{ strength.area }}</q-item-label>
                        <q-item-label caption class="text-grey-8">{{ strength.description }}</q-item-label>
                        <q-item-label caption class="text-grey-7 q-mt-xs">
                          <strong>Relevância:</strong> {{ strength.relevance }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>

                <q-separator class="q-my-md" />

                <!-- Weaknesses -->
                <div v-if="candidate.weaknesses.length > 0" class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold text-negative q-mb-sm">
                    <q-icon name="thumb_down" color="negative" class="q-mr-xs" />
                    Pontos Fracos ({{ candidate.weaknesses.length }})
                  </div>
                  <q-list dense>
                    <q-item v-for="(weakness, wIndex) in candidate.weaknesses" :key="wIndex">
                      <q-item-section>
                        <q-item-label class="text-weight-medium">{{ weakness.area }}</q-item-label>
                        <q-item-label caption class="text-grey-8">{{ weakness.description }}</q-item-label>
                        <q-item-label caption class="text-grey-7 q-mt-xs">
                          <strong>Impacto:</strong> {{ weakness.impact }}
                        </q-item-label>
                        <q-item-label caption class="text-primary q-mt-xs">
                          <strong>Recomendação:</strong> {{ weakness.recommendation }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>

                <q-separator class="q-my-md" />

                <!-- Skills Section -->
                <div class="row q-col-gutter-md">
                  
                  <!-- Skill Match -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="check" color="positive" class="q-mr-xs" />
                      Competências Correspondentes
                    </div>
                    <div v-if="candidate.skill_match.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.skill_match" 
                        :key="index"
                        color="positive"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>

                  <!-- Missing Skills -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="close" color="negative" class="q-mr-xs" />
                      Competências em Falta
                    </div>
                    <div v-if="candidate.missing_skills.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.missing_skills" 
                        :key="index"
                        color="negative"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>

                  <!-- Transferable Skills -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="swap_horiz" color="info" class="q-mr-xs" />
                      Competências Transferíveis
                    </div>
                    <div v-if="candidate.transferable_skills.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.transferable_skills" 
                        :key="index"
                        color="info"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>
                </div>

              </q-card-section>
            </q-card>
          </q-expansion-item>
        </q-list>
      </div>

      <!-- Talents Section -->
      <div>
        <div class="text-h5 q-mb-md">
          <q-icon name="star" color="warning" size="sm" class="q-mr-sm" />
          Talentos Potenciais
          <q-chip color="warning" text-color="white" class="q-ml-sm" v-if="evaluatedCandidates.talents">
            {{ evaluatedCandidates.talents.length }}
          </q-chip>
        </div>

        <q-list bordered separator v-if="evaluatedCandidates.talents">
          <q-expansion-item
            v-for="(candidate, index) in evaluatedCandidates.talents"
            :key="'talent-' + index"
            expand-separator
            :label="candidate.full_name"
            :caption="candidate.job_title"
            header-class="bg-white"
          >
            <template v-slot:header>
              <q-item-section avatar>
                <q-avatar color="warning" text-color="white" icon="person" />
              </q-item-section>

              <q-item-section>
                <q-item-label class="text-weight-bold">{{ candidate.full_name }}</q-item-label>
                <q-item-label caption>VAGA: {{ candidate.job_title }}</q-item-label>
              </q-item-section>

              <q-item-section side>
                <q-chip 
                  :color="getRecommendationColor(candidate.recommendation)" 
                  text-color="white"
                  size="sm"
                >
                  {{ candidate.recommendation }}
                </q-chip>
              </q-item-section>
            </template>

            <q-card flat bordered>
              <q-card-section>
                
                <!-- Experience Evaluation -->
                <div class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold q-mb-sm">
                    <q-icon name="work" color="primary" class="q-mr-xs" />
                    Avaliação de Experiência
                  </div>
                  <div class="text-body2 text-grey-8">
                    {{ candidate.experience_evaluation }}
                  </div>
                </div>

                <q-separator class="q-my-md" />

                <!-- Strengths -->
                <div v-if="candidate.strengths.length > 0" class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold text-positive q-mb-sm">
                    <q-icon name="thumb_up" color="positive" class="q-mr-xs" />
                    Pontos Fortes ({{ candidate.strengths.length }})
                  </div>
                  <q-list dense>
                    <q-item v-for="(strength, sIndex) in candidate.strengths" :key="sIndex">
                      <q-item-section>
                        <q-item-label class="text-weight-medium">{{ strength.area }}</q-item-label>
                        <q-item-label caption class="text-grey-8">{{ strength.description }}</q-item-label>
                        <q-item-label caption class="text-grey-7 q-mt-xs">
                          <strong>Relevância:</strong> {{ strength.relevance }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>

                <q-separator v-if="candidate.strengths.length > 0" class="q-my-md" />

                <!-- Weaknesses -->
                <div v-if="candidate.weaknesses.length > 0" class="q-mb-md">
                  <div class="text-subtitle2 text-weight-bold text-negative q-mb-sm">
                    <q-icon name="thumb_down" color="negative" class="q-mr-xs" />
                    Pontos Fracos ({{ candidate.weaknesses.length }})
                  </div>
                  <q-list dense>
                    <q-item v-for="(weakness, wIndex) in candidate.weaknesses" :key="wIndex">
                      <q-item-section>
                        <q-item-label class="text-weight-medium">{{ weakness.area }}</q-item-label>
                        <q-item-label caption class="text-grey-8">{{ weakness.description }}</q-item-label>
                        <q-item-label caption class="text-grey-7 q-mt-xs">
                          <strong>Impacto:</strong> {{ weakness.impact }}
                        </q-item-label>
                        <q-item-label caption class="text-primary q-mt-xs">
                          <strong>Recomendação:</strong> {{ weakness.recommendation }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>

                <q-separator class="q-my-md" />

                <!-- Skills Section -->
                <div class="row q-col-gutter-md">
                  
                  <!-- Skill Match -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="check" color="positive" class="q-mr-xs" />
                      Competências Correspondentes
                    </div>
                    <div v-if="candidate.skill_match.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.skill_match" 
                        :key="index"
                        color="positive"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>

                  <!-- Missing Skills -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="close" color="negative" class="q-mr-xs" />
                      Competências em Falta
                    </div>
                    <div v-if="candidate.missing_skills.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.missing_skills" 
                        :key="index"
                        color="negative"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>

                  <!-- Transferable Skills -->
                  <div class="col-12 col-md-4">
                    <div class="text-subtitle2 text-weight-bold q-mb-sm">
                      <q-icon name="swap_horiz" color="info" class="q-mr-xs" />
                      Competências Transferíveis
                    </div>
                    <div v-if="candidate.transferable_skills.length > 0">
                      <q-chip 
                        v-for="(skill, index) in candidate.transferable_skills" 
                        :key="index"
                        color="info"
                        text-color="white"
                        size="sm"
                        class="q-ma-xs"
                      >
                        {{ skill }}
                      </q-chip>
                    </div>
                    <div v-else class="text-grey-7 text-caption">Nenhuma</div>
                  </div>
                </div>

              </q-card-section>
            </q-card>
          </q-expansion-item>
        </q-list>
      </div>

    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  name: 'CandidatesList',

  data() {
    return {
      evaluatedCandidates: {
        valids: [
          
        ],
        talents: [
         
        ]
      }
    };
  },
  mounted() {
    this.getEvaluatedCandidates();
  },
  methods: {
    getRecommendationColor(recommendation) {
      const colorMap = {
        'Recommend with Conditions': 'orange',
        'Do Not Recommend': 'red',
        'Highly Recommend': 'green',
        'Recommend': 'positive'
      };
      return colorMap[recommendation] || 'grey';
    },
    getEvaluatedCandidates() {
      axios.get('http://localhost:3000/evaluateded-candidatess')
        .then(response => {
          console.log(response.data)
          this.evaluatedCandidates.valids = response.data.valids;
            this.evaluatedCandidates.talents = response.data.telents;
        })
        .catch(error => {
          console.error('Error fetching evaluated candidates:', error);
        });
    }
  },
};
</script>

<style scoped>
.q-expansion-item {
  transition: all 0.3s ease;
}
</style>