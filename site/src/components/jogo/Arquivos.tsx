'use client'

import { IconFileText } from '@tabler/icons-react'
import { useId, useState } from 'react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { arvoreAtual, ignorado, resolverConflito, temMarcas, type Repositorio } from '@/lib/jogo/repositorio'
import css from './Arquivos.module.css'
import instrumento from './instrumento.module.css'

function estadoDoArquivo(repo: Repositorio, nome: string) {
  const texto = repo.pasta[nome] ?? ''
  if (temMarcas(texto)) return { texto: 'em conflito', tom: 'alerta' }
  if (!(nome in repo.preparo) && ignorado(repo, nome)) return { texto: 'ignorado', tom: 'neutro' }
  if (!repo.iniciado || !(nome in repo.preparo)) return { texto: 'o Git não conhece', tom: 'neutro' }
  if (repo.preparo[nome] !== texto) return { texto: 'mudou', tom: 'alerta' }
  if (arvoreAtual(repo)[nome] !== texto) return { texto: 'separado', tom: 'luz' }
  return { texto: 'salvo', tom: 'neutro' }
}

export function Arquivos({
  repo,
  comAjuda,
  aoSalvar
}: {
  repo: Repositorio
  /** No modo difícil, a pessoa resolve o conflito escrevendo. */
  comAjuda: boolean
  aoSalvar: (nome: string, texto: string) => void
}) {
  return (
    <section className={instrumento.quadro} aria-labelledby="pasta">
      <h2 id="pasta">Sua pasta</h2>
      <ul className={css.lista}>
        {Object.entries(repo.pasta).map(([nome, texto]) => (
          // Se um comando mudar o arquivo, o editor recomeça com o texto novo.
          <Arquivo
            key={`${nome}:${texto}`}
            nome={nome}
            texto={texto}
            estado={estadoDoArquivo(repo, nome)}
            comAjuda={comAjuda}
            aoSalvar={(novo) => aoSalvar(nome, novo)}
          />
        ))}
      </ul>
    </section>
  )
}

interface PropsDoArquivo {
  nome: string
  texto: string
  estado: { texto: string; tom: string }
  comAjuda: boolean
  aoSalvar: (texto: string) => void
}

const lados = [
  ['minha', 'Ficar com a parte de cima'],
  ['outra', 'Ficar com a parte de baixo'],
  ['ambas', 'Ficar com as duas']
] as const

function Arquivo({ nome, texto, estado, comAjuda, aoSalvar }: PropsDoArquivo) {
  const id = useId()
  const [rascunho, setRascunho] = useState<string | null>(null)
  const editando = rascunho !== null

  return (
    <li className={css.arquivo}>
      <p className={css.nome}>
        <Icone de={IconFileText} />
        <label htmlFor={editando ? id : undefined}>{nome}</label>
        <span data-tom={estado.tom}>{estado.texto}</span>
      </p>

      {editando ? (
        <>
          <textarea
            id={id}
            value={rascunho}
            rows={6}
            spellCheck={false}
            autoFocus
            onChange={(e) => setRascunho(e.target.value)}
          />
          {comAjuda && temMarcas(rascunho) && (
            <div className={css.lados}>
              {lados.map(([lado, rotulo]) => (
                <button
                  key={lado}
                  type="button"
                  onClick={() => setRascunho(resolverConflito(rascunho, lado))}
                >
                  {rotulo}
                </button>
              ))}
            </div>
          )}
          <div className={css.acoes}>
            <button
              type="button"
              className={botao.principal}
              onClick={() => (rascunho === texto ? setRascunho(null) : aoSalvar(rascunho))}
            >
              Salvar arquivo
            </button>
            <button type="button" className={botao.discreto} onClick={() => setRascunho(null)}>
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <>
          <pre>{texto}</pre>
          <button
            type="button"
            className={css.editar}
            aria-label={`Editar ${nome}`}
            onClick={() => setRascunho(texto)}
          >
            Editar
          </button>
        </>
      )}
    </li>
  )
}
