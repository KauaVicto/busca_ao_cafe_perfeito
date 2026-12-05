<template>
  <div class="container my-3">
    <div class="card">
      <div class="card-title">
        <h1 class="display-4 text-center">Busca ao café perfeito</h1>
      </div>
      <div class="card-body">





        <DataTable id="dataTable" :data="cafes" :columns="columns" :options="options"
          class="table table-striped display">
          <thead>
            <tr>
              <th width="10%">Data</th>
              <th width="10%">Turno</th>
              <th width="15%">Marca</th>
              <th width="15%">Criador</th>
              <th width="10%">Café(g)</th>
              <th width="10%">Açúcar(g)</th>
              <th width="10%">Nota Geral</th>
              <th width="10%">Avaliações</th>
              <th width="10%">Ação</th>
            </tr>
          </thead>
        </DataTable>
        <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#cadastrarCafeModal">
          Cadastrar café
        </button>

        <GraficoNotaGeral :key="componenteKey" />

        <GraficoAmargor :key="componenteKey" />


      </div>
    </div>

    <div class="modal fade modal-cafe" id="cadastrarCafeModal" tabindex="-1" aria-labelledby="cadastrarCafeTitulo"
      aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header align-items-start">
            <div class="d-flex align-items-center gap-3">
              <span class="material-symbols-outlined cafe-detalhes-icone" aria-hidden="true">coffee</span>
              <h5 class="modal-title" id="cadastrarCafeTitulo">Cadastrar café</h5>
            </div>
            <button type="button" class="btn-close" id="close_modal_cafe" data-bs-dismiss="modal"
              aria-label="Fechar"></button>
          </div>
          <form class="cafe-cadastro-form" @submit.prevent="formCadastrarCafe">
            <div class="modal-body">
              <div class="row g-2 mb-2">
                <div class="col-12">
                  <label for="marca" class="form-label cafe-detalhes-rotulo mb-1">Marca</label>
                  <input type="text" class="form-control" v-model="form.nome" id="marca" required>
                </div>
                <div class="col-6">
                  <label for="dia" class="form-label cafe-detalhes-rotulo mb-1">Dia</label>
                  <input type="date" class="form-control" v-model="form.dia" id="dia" required>
                </div>
                <div class="col-6">
                  <label for="turno" class="form-label cafe-detalhes-rotulo mb-1">Turno</label>
                  <select class="form-select" v-model="form.turno" id="turno" required>
                    <option value="1">Manhã</option>
                    <option value="2">Tarde</option>
                    <option value="3">Noite</option>
                  </select>
                </div>
              </div>
              <div class="row g-2 align-items-end mb-2">
                <div class="col-4">
                  <label for="quantidade_cafe" class="form-label cafe-detalhes-rotulo mb-1">Café (g)</label>
                  <input type="number" step="0.1" class="form-control" v-model="form.quantidade_cafe"
                    id="quantidade_cafe" required>
                </div>
                <div class="col-4">
                  <label for="quantidade_agua" class="form-label cafe-detalhes-rotulo mb-1">Água (g)</label>
                  <input type="number" step="0.1" class="form-control" v-model="form.quantidade_agua"
                    id="quantidade_agua" required>
                </div>
                <div class="col-4">
                  <label for="moagem" class="form-label cafe-detalhes-rotulo mb-1">Moagem <span
                      class="fw-normal">(opcional)</span></label>
                  <input type="number" step="1" class="form-control" v-model.number="form.moagem" id="moagem">
                </div>
              </div>
              <div class="row g-2 mb-3">
                <div class="col-6">
                  <label for="quantidade_acucar" class="form-label cafe-detalhes-rotulo mb-1">Açúcar (g)</label>
                  <input type="number" step="0.1" class="form-control" v-model="form.quantidade_acucar"
                    id="quantidade_acucar" required>
                </div>
                <div class="col-6">
                  <label for="criador" class="form-label cafe-detalhes-rotulo mb-1">Criador</label>
                  <input type="text" class="form-control" v-model="form.criador" id="criador" required>
                </div>
              </div>
              <div class="cafe-detalhes-receita">
                <label for="receita" class="form-label cafe-detalhes-rotulo d-flex align-items-center gap-2">
                  <span class="material-symbols-outlined" aria-hidden="true">menu_book</span>
                  Receita <span class="fw-normal">(opcional)</span>
                </label>
                <textarea class="form-control" v-model="form.receita" id="receita" rows="3"></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Fechar</button>
              <button type="submit" class="btn cafe-cadastro-enviar">Cadastrar</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div class="modal fade modal-cafe" id="cadastrarAvaliacaoModal" tabindex="-1"
      aria-labelledby="cadastrarAvaliacaoTitulo" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header align-items-start">
            <div class="d-flex align-items-center gap-3">
              <span class="material-symbols-outlined cafe-detalhes-icone" aria-hidden="true">coffee</span>
              <h5 class="modal-title mb-0" id="cadastrarAvaliacaoTitulo">Cadastrar Avaliação</h5>
            </div>
            <button type="button" class="btn-close" id="close_modal_avaliacao" data-bs-dismiss="modal"
              aria-label="Fechar"></button>
          </div>
          <div class="modal-body">


            <form class="cafe-avaliacao-form" @submit.prevent="formCadastrarAvaliacao">

              <label for="acidez" class="form-label cafe-detalhes-rotulo">Acidez <span class="badge">{{
                parseFloat(formAvaliacao.acidez) == 3 ? 'Ideal' : parseFloat(formAvaliacao.acidez).toFixed(1)
                  }}</span></label>
              <input type="range" v-model="formAvaliacao.acidez" class="form-range" min="1" max="5" step="0.1"
                id="acidez">

              <label for="doce" class="form-label cafe-detalhes-rotulo">Doçura <span class="badge">{{
                parseFloat(formAvaliacao.doce) == 3 ? 'Ideal' : parseFloat(formAvaliacao.doce).toFixed(1)
                  }}</span></label>
              <input type="range" v-model="formAvaliacao.doce" @change="alterLabelDoce" class="form-range" min="1"
                max="5" step="0.1" id="doce">

              <label for="amargor" class="form-label cafe-detalhes-rotulo">Amargor <span class="badge">{{
                parseFloat(formAvaliacao.amargor) == 3 ? 'Ideal' :
                  parseFloat(formAvaliacao.amargor).toFixed(1) }}</span></label>
              <input type="range" v-model="formAvaliacao.amargor" @change="alterLabelAmargor" class="form-range" min="1"
                max="5" step="0.1" id="amargor">

              <label for="sabor" class="form-label cafe-detalhes-rotulo">Sabor <span class="badge">{{
                parseFloat(formAvaliacao.sabor).toFixed(1) }}</span></label>
              <input type="range" v-model="formAvaliacao.sabor" class="form-range" min="0" max="10" step="0.1"
                id="sabor">

              <label for="nota_geral" class="form-label cafe-detalhes-rotulo">Nota Geral <span class="badge">{{
                parseFloat(formAvaliacao.nota_geral).toFixed(1) }}</span></label>
              <input type="range" v-model="formAvaliacao.nota_geral" class="form-range" min="0" max="10" step="0.1"
                id="nota_geral">

              <div class="mb-3 form-group">
                <label for="comentario" class="form-label cafe-detalhes-rotulo">Comentário</label>
                <textarea v-model="formAvaliacao.comentario" class="form-control" id="comentario"></textarea>
              </div>
              <button type="submit" class="btn cafe-cadastro-enviar">Enviar</button>
              <span id="obs" class="m-3">* Por favor, avalie apenas uma vez</span>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div class="modal fade modal-cafe" id="visualizarCafeModal" tabindex="-1" aria-labelledby="visualizarCafeTitulo"
      aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header align-items-start">
            <div class="d-flex align-items-center gap-3">
              <span class="material-symbols-outlined cafe-detalhes-icone" aria-hidden="true">coffee</span>
              <div class="text-break row">
                <p class="cafe-detalhes-rotulo mb-1">Detalhes do café</p>
                <h5 class="modal-title col-12" id="visualizarCafeTitulo">{{ cafeSelecionado?.nome || 'Café' }}</h5>
              </div>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
          </div>
          <div v-if="cafeSelecionado" class="modal-body">
            <dl class="row g-2 mb-2 cafe-detalhes-campos">
              <div class="col-6">
                <dt>Marca</dt>
                <dd>{{ cafeSelecionado.nome }}</dd>
              </div>
              <div class="col-6">
                <dt>Criador</dt>
                <dd>{{ cafeSelecionado.criador }}</dd>
              </div>
              <div class="col-6">
                <dt>Dia</dt>
                <dd>{{ formatarDia(cafeSelecionado.dia) }}</dd>
              </div>
              <div class="col-6">
                <dt>Turno</dt>
                <dd>{{ turnos[cafeSelecionado.turno] ?? 'Não informado' }}</dd>
              </div>
            </dl>
            <dl class="row g-2 align-items-end mb-2 cafe-detalhes-campos">
              <div class="col-3">
                <dt>Café (g)</dt>
                <dd>{{ cafeSelecionado.quantidade_cafe }}</dd>
              </div>
              <div class="col-3">
                <dt>Água (g)</dt>
                <dd>{{ cafeSelecionado.quantidade_agua }}</dd>
              </div>
              <div class="col-3">
                <dt>Moagem</dt>
                <dd>{{ cafeSelecionado.moagem ?? 'Não informada' }}</dd>
              </div>
              <div class="col-3">
                <dt>Açúcar (g)</dt>
                <dd>{{ cafeSelecionado.quantidade_acucar }}</dd>
              </div>
            </dl>
            <section class="cafe-detalhes-receita" aria-labelledby="cafeReceitaTitulo">
              <h6 id="cafeReceitaTitulo" class="d-flex align-items-center gap-2 mb-2">
                <span class="material-symbols-outlined" aria-hidden="true">menu_book</span>
                Receita
              </h6>
              <p class="mb-0 text-break">{{ cafeSelecionado.receita || 'Não informada' }}</p>
            </section>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Fechar</button>
          </div>
        </div>
      </div>
    </div>

    <div class="modal fade" id="modal_comentarios" tabindex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle"
      aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="exampleModalLongTitle">Comentários</h5>
          </div>
          <div class="modal-body">
            <ul id="listagem_comentario">
              <li v-for="(comentario, index) in comentarios" :key="index">{{ comentario }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import GraficoAmargor from '@/components/GraficoAmargor.vue'; // @ is an alias to /src
import GraficoNotaGeral from '@/components/GraficoNotaGeral.vue';
import { api } from '@/config/axios'
import { converterData } from '@/config/date'
import DataTable from 'datatables.net-vue3';
import DataTableLib from 'datatables.net-bs5';
import Buttons from 'datatables.net-buttons-bs5';
import 'datatables.net-responsive-bs5';
import moment from 'moment'
import { options } from '@/config/datatable';
import $ from 'jquery';

DataTable.use(DataTableLib)

export interface Cafe {
  id: number;
  dia: string;
  turno: number;
  nome: string;
  quantidade_cafe: number;
  quantidade_agua: number;
  moagem: number | null;
  receita: string | null;
  quantidade_acucar: number;
  criador: string;
  nota_geral: string;
  total_avaliacao: number;
}

interface returnData {
  cafes: Cafe[],
  cafeSelecionado: Cafe | null,
  turnos: Record<number, string>,
  columns: any,
  options: object,
  form: any,
  formAvaliacao: any,
  labelAmargor: string,
  labelDoce: string,
  componenteKey: number,
  comentarios: Array<string>
}

export default defineComponent({
  name: 'CafeView',
  components: {
    GraficoAmargor,
    GraficoNotaGeral,
    DataTable
  },
  data(): returnData {
    return {
      cafes: [],
      cafeSelecionado: null,
      turnos: { 1: 'Manhã', 2: 'Tarde', 3: 'Noite' },
      columns: [
        {
          data: 'dia', render: function (data: any, type: any, row: any, meta: any) {
            if (type === 'sort') {
              return moment(data).format('YYYY-MM-DD')
            } else {
              return moment(data).format('DD/MM/YYYY')
            }
          }
        },
        {
          data: 'turno', render: function (data: any, type: any, row: any, meta: any) {
            if (type === 'sort') {
              return data;
            }


            switch (data) {
              case 1:
                return '<span class="badge bg-primary">Manhã</span>'
                break;
              case 2:
                return '<span class="badge bg-primary">Tarde</span>'
                break;
              case 3:
                return '<span class="badge bg-primary">Noite</span>'
                break;
              default:
                return '&nbsp;'
                break;
            }
          }
        },
        { data: 'nome' },
        { data: 'criador' },
        { data: 'quantidade_cafe' },
        { data: 'quantidade_acucar' },
        { data: 'nota_geral' },
        { data: 'total_avaliacao' },
        {
          data: null, render: function (data: Cafe, type: string) {
            if (type !== 'display') {
              return ''
            }

            return `
              <div class="dropdown menu-acoes-cafe">
                <button type="button" class="btn btn-sm btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                  Ação
                </button>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li><button type="button" class="dropdown-item abrir_modal_cafe" data-id="${data.id}" data-bs-toggle="modal" data-bs-target="#visualizarCafeModal">Visualizar café</button></li>
                  <li><button type="button" class="dropdown-item abrir_modal_avaliacao" data-id="${data.id}" data-bs-toggle="modal" data-bs-target="#cadastrarAvaliacaoModal">Avaliar café</button></li>
                  <li><button type="button" class="dropdown-item abrir_comentario" data-id="${data.id}" data-bs-toggle="modal" data-bs-target="#modal_comentarios">Ver comentários</button></li>
                </ul>
              </div>
            `
          },
          orderable: false
        }

      ],
      options: options,
      form: {
        dia: converterData(new Date().toUTCString()),
        nome: '',
        turno: 1,
        quantidade_cafe: 0,
        quantidade_agua: 0,
        moagem: '',
        receita: '',
        quantidade_acucar: 0,
        criador: ''
      },
      formAvaliacao: {
        sabor: '0',
        amargor: '3',
        doce: '3',
        acidez: '3',
        nota_geral: '0',
        comentario: '',
        cafe_id: ''
      },
      labelAmargor: 'Ideal',
      labelDoce: 'Ideal',
      comentarios: [],
      componenteKey: 0
    }
  },
  async mounted() {
    $(this.$el).on('click', '.abrir_modal_cafe', this.abrir_modal_cafe)

    await this.listCafes();

    $('body').on('click', '.abrir_comentario', this.abrir_comentarios)

    $('body').on('click', '.abrir_modal_avaliacao', this.abrir_modal_avaliacao)

  },
  beforeUnmount() {
    $(this.$el).off('click', '.abrir_modal_cafe', this.abrir_modal_cafe)
  },
  methods: {
    formatarDia(dia: string) {
      return moment(dia).format('DD/MM/YYYY')
    },
    abrir_modal_cafe(evento: JQuery.ClickEvent) {
      const cafeId = Number($(evento.currentTarget).attr('data-id'))
      this.cafeSelecionado = this.cafes.find(cafe => cafe.id === cafeId) ?? null
    },
    formCadastrarCafe() {
      const data = {
        dia: this.form.dia,
        nome: this.form.nome,
        turno: parseInt(this.form.turno),
        quantidade_cafe: this.form.quantidade_cafe,
        quantidade_agua: this.form.quantidade_agua,
        moagem: this.form.moagem === '' ? null : this.form.moagem,
        receita: this.form.receita === '' ? null : this.form.receita,
        quantidade_acucar: this.form.quantidade_acucar,
        criador: this.form.criador
      }
      api.post('/cafe/create', data)
        .then(response => {
          this.form.quantidade_agua = 0
          this.listCafes()
          $('#close_modal_cafe').trigger('click')
          this.componenteKey++;

        })
    },
    async listCafes() {
      const response = await api.get('/cafe/findall')

      this.cafes = response.data.cafes.map((cafe: Cafe) => {
        let { criador, dia, turno, id, nome, quantidade_acucar, quantidade_cafe, quantidade_agua, moagem, receita, nota_geral, total_avaliacao } = cafe

        let nota: number = parseFloat(nota_geral)
        if (!nota_geral)
          nota = 0

        return {
          id: id,
          dia: converterData(dia),
          turno: turno,
          nome: nome,
          quantidade_cafe: quantidade_cafe,
          quantidade_agua: quantidade_agua ?? 0,
          moagem: moagem,
          receita: receita,
          quantidade_acucar: quantidade_acucar,
          criador: criador,
          nota_geral: nota.toFixed(1),
          total_avaliacao: total_avaliacao
        }
      })

    },
    async abrir_comentarios(e: any) {
      let cafeId = $(e.target).attr('data-id')

      const response = await api.get(`/avaliacao/findByCafe/${cafeId}`)

      this.comentarios = response.data.avaliacoes.map((value: any) => {
        return value.comentario
      })
      this.comentarios = this.comentarios.filter((value: any) => {
        if (value && value.trim() !== '') {
          return true
        }

        return false
      })

    },
    abrir_modal_avaliacao(e: any) {
      this.formAvaliacao.cafe_id = $(e.target).attr('data-id')
      console.log(this.formAvaliacao)
    },


    formCadastrarAvaliacao() {

      api.post('/avaliacao/create', {
        sabor: parseFloat(this.formAvaliacao.sabor),
        amargor: parseFloat(this.formAvaliacao.amargor),
        doce: parseFloat(this.formAvaliacao.doce),
        acidez: parseFloat(this.formAvaliacao.acidez),
        nota_geral: parseFloat(this.formAvaliacao.nota_geral),
        comentario: this.formAvaliacao.comentario,
        cafe_id: parseInt(this.formAvaliacao.cafe_id)
      })
        .then(response => response.data)
        .then((response: any) => {
          $('#close_modal_avaliacao').trigger('click')

          let cafeFind = this.cafes.find((cafe) => {
            return cafe.id == response.cafe.id
          })!

          cafeFind.total_avaliacao = response.cafe.total_avaliacao
          cafeFind.nota_geral = response.cafe.nota_geral.toFixed(1)

          this.formAvaliacao.sabor = '0',
            this.formAvaliacao.amargor = '3',
            this.formAvaliacao.doce = '3',
            this.formAvaliacao.acidez = '3',
            this.formAvaliacao.nota_geral = '0',
            this.formAvaliacao.comentario = '',
            this.formAvaliacao.cafe_id = ''

          this.componenteKey++;
        })
    },
    alterLabelAmargor(event: any) {
      let amargor = parseInt(event.target.value)
      switch (amargor) {
        case 1:
          this.labelAmargor = 'Muito fraco'
          break;
        case 2:
          this.labelAmargor = 'Fraco'
          break;
        case 3:
          this.labelAmargor = 'Ideal'
          break;
        case 4:
          this.labelAmargor = 'Forte'
          break;
        case 5:
          this.labelAmargor = 'Muito Forte'
          break;
      }
    },
    alterLabelDoce(event: any) {
      let doce = parseInt(event.target.value)
      switch (doce) {
        case 1:
          this.labelDoce = 'Muito pouco doce'
          break;
        case 2:
          this.labelDoce = 'Pouco doce'
          break;
        case 3:
          this.labelDoce = 'Ideal'
          break;
        case 4:
          this.labelDoce = 'Doce'
          break;
        case 5:
          this.labelDoce = 'Muito doce'
          break;
      }
    },
  }
});
</script>

<style>
@import 'datatables.net-bs5';

.modal-cafe {
  --cafe-superficie: #f6f3ef;
  --cafe-destaque: #f1e2d4;
  --cafe-icone: #714530;
  --cafe-borda: #e5dbd1;
}

.dark-mode .modal-cafe {
  --cafe-superficie: #2e2a27;
  --cafe-destaque: #48362d;
  --cafe-icone: #f4c8a8;
  --cafe-borda: #4f4239;
}

.modal-cafe .modal-content {
  border: 1px solid var(--cafe-borda);
  border-radius: 1.25rem;
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, .2);
  text-align: left;
}

.modal-cafe .modal-header,
.modal-cafe .modal-body {
  padding: 1.25rem;
}

.modal-cafe .modal-header {
  background: var(--cafe-superficie);
  border-bottom-color: var(--cafe-borda);
}

.dark-mode .modal-cafe .btn-close {
  filter: invert(1);
}

.cafe-detalhes-icone {
  display: grid;
  flex: 0 0 3rem;
  height: 3rem;
  place-items: center;
  border-radius: .875rem;
  background: var(--cafe-destaque);
  color: var(--cafe-icone);
}

.modal-cafe .modal-title {
  font-size: 1.375rem;
  font-weight: 700;
}

.cafe-detalhes-receita {
  padding: .75rem 1rem;
  border: 1px solid var(--cafe-borda);
  border-radius: .875rem;
  background: var(--cafe-superficie);
}

.cafe-detalhes-rotulo,
.cafe-detalhes-campos dt {
  color: var(--cafe-icone);
  font-size: .8125rem;
  font-weight: 600;
}

.cafe-detalhes-campos dd {
  margin: .25rem 0 0;
  overflow-wrap: anywhere;
}

.cafe-detalhes-receita h6 {
  color: var(--cafe-icone);
  font-weight: 700;
}

.cafe-detalhes-receita p {
  white-space: pre-wrap;
}

.cafe-cadastro-form {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.modal-cafe .modal-footer {
  border-top-color: var(--cafe-borda);
}

@media (min-width: 576px) {
  .modal-cafe .modal-dialog {
    max-width: min(680px, calc(100% - 2rem));
  }
}

.modal-cafe .form-control,
.modal-cafe .form-select {
  border-radius: .625rem;
  border-color: var(--cafe-borda);
}

.dark-mode .cafe-cadastro-form,
.dark-mode .cafe-avaliacao-form {
  color-scheme: dark;
}

.dark-mode .cafe-cadastro-form textarea,
.dark-mode .cafe-avaliacao-form textarea {
  background-color: var(--backgroud-input-dark);
  color: var(--color-white);
}

.dark-mode .modal-cafe .btn-outline-secondary {
  color: var(--color-white);
}

.cafe-cadastro-enviar {
  background-color: var(--cafe-icone);
  color: var(--cafe-superficie);
}

.cafe-cadastro-enviar:hover,
.cafe-cadastro-enviar:focus {
  background-color: var(--cafe-destaque);
  border-color: var(--cafe-icone);
  color: var(--cafe-icone);
}

.cafe-avaliacao-form .badge {
  background-color: var(--cafe-destaque);
  color: var(--cafe-icone);
}

.cafe-avaliacao-form .form-range::-webkit-slider-runnable-track {
  background-color: var(--cafe-destaque);
}

.cafe-avaliacao-form .form-range::-moz-range-track {
  background-color: var(--cafe-destaque);
}

.cafe-avaliacao-form .form-range::-webkit-slider-thumb,
.cafe-avaliacao-form .form-range:active::-webkit-slider-thumb {
  background-color: var(--cafe-icone);
}

.cafe-avaliacao-form .form-range::-moz-range-thumb,
.cafe-avaliacao-form .form-range:active::-moz-range-thumb {
  background-color: var(--cafe-icone);
}

.cafe-avaliacao-form .form-range:focus::-webkit-slider-thumb {
  box-shadow: 0 0 0 .125rem var(--cafe-superficie), 0 0 0 .25rem var(--cafe-icone);
}

.cafe-avaliacao-form .form-range:focus::-moz-range-thumb {
  box-shadow: 0 0 0 .125rem var(--cafe-superficie), 0 0 0 .25rem var(--cafe-icone);
}

form {
  text-align: left;
}

/* Estilo para listas não ordenadas */
#listagem_comentario {
  padding: 10px;
  margin: 20px;
  border: 1px solid #ddd;
  /* Borda ao redor da lista */
  background-color: #f9f9f9;
  /* Cor de fundo */
}

/* Estilo para itens da lista */
#listagem_comentario li {
  list-style: none;
  color: #333;
  /* Cor do texto */
  font-size: 16px;
  /* Tamanho do texto */
  padding: 5px 0;
  /* Espaçamento vertical */
  border-bottom: 1px solid #ddd;
  /* Linha divisória entre itens */
}

.dark-mode .card {
  background-color: var(--background-dark);
  color: var(--color-white) !important;
}

.dark-mode .modal .modal-content {
  background-color: var(--background-dark);
  color: var(--color-white);
}

.dark-mode .modal .modal-content input,
.dark-mode .modal .modal-content select {
  background-color: var(--backgroud-input-dark);
  color: var(--color-white);
}

.dark-mode table.dataTable {
  background-color: #2b2b2b;
  color: var(--color-white);
}

.dark-mode table.dataTable th {
  background-color: #333333;
  color: var(--color-white);
}

.dark-mode table.dataTable td {
  background-color: #3b3b3b;
  color: var(--color-white);
}

.dark-mode table.dataTable a,
.dark-mode table.dataTable button {
  color: var(--color-white);
}

.dark-mode .menu-acoes-cafe .dropdown-menu {
  background-color: var(--background-dark);
  border-color: var(--backgroud-input-dark);
}

.dark-mode .menu-acoes-cafe .dropdown-item {
  color: var(--color-white);
}

.dark-mode .menu-acoes-cafe .dropdown-item:hover,
.dark-mode .menu-acoes-cafe .dropdown-item:focus {
  background-color: var(--backgroud-input-dark);
}

.dark-mode .pagination .page-item,
.dark-mode .pagination .page-item .page-link {
  background-color: #4b4b4b !important;
  border-color: #222222 !important;
  color: var(--color-white);
}

.dark-mode .pagination .page-item.active,
.dark-mode .pagination .page-item.active .page-link {
  background-color: #252525 !important;
  border-color: #4d4d4d !important;
}

.dark-mode .pagination .page-item.disabled,
.dark-mode .pagination .page-item.disabled .page-link {
  color: #8b8b8b;
}
</style>
