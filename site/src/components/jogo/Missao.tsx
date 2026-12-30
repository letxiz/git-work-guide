import { IconBulb, IconCheck, IconPencil } from '@tabler/icons-react'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import type { FaseDeTerminal } from '@/lib/jogo/fases'
import { terminou, type Partida } from '@/lib/jogo/partida'
import css from './Missao.module.css'
import { Montador } from './Montador'

interface Props {
  fase: FaseDeTerminal
  partida: Partida
  digitado: string
  aoMudar: (comando: string) => void
  aoEnviar: () => void
  aoUsarComando: (comando: string) => void
  aoPedirDica: (objetivo: number) => void
  aoVerResultado: () => void
}

/**
 * O que a pessoa precisa fazer. Cada modo mostra de um jeito:
 * no fácil, o comando novo vem pronto; no intermediário, em peças; no difícil, só o resultado esperado.
 */
export function Missao(props: Props) {
  const { fase, partida, digitado, aoMudar, aoEnviar, aoUsarComando, aoPedirDica, aoVerResultado } = props

  return (
    <section className={css.missao} aria-labelledby="missao">
      <h2 id="missao">{fase.livre ? 'O problema' : 'Sua missão'}</h2>
      <p className={css.historia}>{fase.historia}</p>
      {fase.livre && (
        <p className={css.livre}>Deixe tudo isto certo, na ordem e com os comandos que você quiser:</p>
      )}
      <ol data-livre={fase.livre}>
        {fase.objetivos.map(({ titulo, texto, ensina, pecas, dica }, i) => {
          const feito = partida.feitos.includes(i)
          const agora = !feito && (fase.livre || i === partida.feitos.length)
          return (
            <li
              key={titulo}
              data-estado={feito ? 'feito' : agora ? 'agora' : 'depois'}
              aria-current={agora && !fase.livre ? 'step' : undefined}
            >
              <span className={css.marca}>
                {feito ? <IconCheck size={18} stroke={3} aria-label="Feito" /> : fase.livre ? '' : i + 1}
              </span>
              <div>
                <strong>{titulo}</strong>
                {agora && (
                  <>
                    <p>{texto}</p>
                    {ensina && (
                      <>
                        <p className={css.rotulo}>Digite no terminal ou clique para preencher:</p>
                        <button type="button" className={css.comando} onClick={() => aoUsarComando(ensina)}>
                          <code>{ensina}</code>
                          <Icone de={IconPencil} tamanho={18} />
                        </button>
                      </>
                    )}
                    {pecas && (
                      <Montador pecas={pecas} comando={digitado} aoMudar={aoMudar} aoEnviar={aoEnviar} />
                    )}
                    {dica && (
                      <Dica
                        texto={dica}
                        comando={!fase.livre}
                        aberta={partida.dicas.includes(i)}
                        aoPedir={() => aoPedirDica(i)}
                      />
                    )}
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {terminou(fase, partida) && (
        <button type="button" className={botao.luz} onClick={aoVerResultado}>
          Ver resultado
        </button>
      )}
    </section>
  )
}

interface PropsDaDica {
  texto: string
  /** A dica é um comando ou uma pista escrita. */
  comando: boolean
  aberta: boolean
  aoPedir: () => void
}

function Dica({ texto, comando, aberta, aoPedir }: PropsDaDica) {
  if (!aberta)
    return (
      <button type="button" className={css.pedir} onClick={aoPedir}>
        <Icone de={IconBulb} /> {comando ? 'Quero uma dica' : 'Quero uma pista'}
      </button>
    )
  return (
    <p className={css.dica}>
      <Icone de={IconBulb} />
      <span>
        {comando ? (
          <>
            Tente: <code>{texto}</code>
          </>
        ) : (
          texto
        )}
      </span>
    </p>
  )
}
