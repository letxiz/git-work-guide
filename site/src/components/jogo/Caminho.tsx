'use client'

import {
  IconArrowLeft,
  IconArrowRight,
  IconBrandGithub,
  IconFileText,
  IconFolder,
  IconPackage,
  IconPackageExport,
  IconRotate,
  type Icon
} from '@tabler/icons-react'
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import botao from '@/components/ui/botao.module.css'
import { Icone } from '@/components/ui/Icone'
import { LinhaDeComando } from '@/components/ui/LinhaDeComando'
import css from './Caminho.module.css'

const lugares: { nome: string; como: string; tecnico: string; icone: Icon }[] = [
  { nome: 'Sua pasta', como: 'A mesa onde você trabalha', tecnico: 'working directory', icone: IconFolder },
  { nome: 'Área de preparo', como: 'A caixa ainda aberta', tecnico: 'staging', icone: IconPackage },
  {
    nome: 'Histórico no seu computador',
    como: 'A caixa fechada e etiquetada',
    tecnico: 'repositório local',
    icone: IconPackageExport
  },
  { nome: 'GitHub', como: 'A encomenda entregue', tecnico: 'repositório remoto', icone: IconBrandGithub }
]

interface Etapa {
  lugar: number
  titulo: string
  texto: string
  comando?: string
  proximo?: string
}

const etapas: [Etapa, ...Etapa[]] = [
  {
    lugar: 0,
    titulo: 'Você mudou um arquivo',
    texto:
      'Você abriu o receita.txt, escreveu e salvou no editor. O Git percebe a mudança, mas ainda não guardou nada.',
    proximo: 'Colocar na caixa'
  },
  {
    lugar: 1,
    titulo: 'Você escolheu o que vai guardar',
    texto: 'O git add coloca o arquivo na caixa. Se você mudou vários arquivos, pode escolher só alguns.',
    comando: 'git add receita.txt',
    proximo: 'Fechar a caixa'
  },
  {
    lugar: 2,
    titulo: 'Você guardou uma versão',
    texto:
      'O git commit fecha a caixa e cola uma etiqueta: a mensagem que você escreveu. Dá para voltar a essa versão depois. Por enquanto, ela só existe no seu computador.',
    comando: 'git commit -m "Adiciona receita de bolo"',
    proximo: 'Enviar'
  },
  {
    lugar: 3,
    titulo: 'Seu trabalho está no GitHub',
    texto:
      'O git push envia a versão. Agora ela tem uma cópia fora do seu computador, e quem tem acesso ao projeto pode ver.',
    comando: 'git push',
    proximo: 'E para receber?'
  },
  {
    lugar: 0,
    titulo: 'Você recebeu o trabalho de outra pessoa',
    texto:
      'Alguém do time também mudou a receita e enviou. O git pull faz o caminho de volta: traz a novidade do GitHub para a sua pasta.',
    comando: 'git pull'
  }
]

export function Caminho({ aoVerTudo }: { aoVerTudo: () => void }) {
  const [n, setN] = useState(0)
  const titulo = useRef<HTMLHeadingElement>(null)
  const etapa = etapas[n] ?? etapas[0]

  function ir(i: number) {
    flushSync(() => setN(i))
    if (i === etapas.length - 1) aoVerTudo()
    titulo.current?.focus({ preventScroll: true })
  }

  return (
    <div>
      <ol className={css.lugares}>
        {lugares.map(({ nome, como, tecnico, icone }, i) => (
          <li key={nome} aria-current={etapa.lugar === i ? 'step' : undefined}>
            <Icone de={icone} tamanho={30} />
            <div>
              <strong>{nome}</strong>
              <span>{como}</span>
              <small>No Git: {tecnico}</small>
            </div>
            {etapa.lugar === i && (
              <span key={n} className={css.arquivo}>
                <Icone de={IconFileText} /> receita.txt
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className={css.etapa}>
        <p className={css.conta}>
          Passo {n + 1} de {etapas.length}
        </p>
        <h2 ref={titulo} tabIndex={-1}>
          {etapa.titulo}
        </h2>
        {etapa.comando && <LinhaDeComando cmd={etapa.comando} />}
        <p className={css.texto}>{etapa.texto}</p>
        <div className={css.botoes}>
          {etapa.proximo ? (
            <button type="button" className={botao.principal} onClick={() => ir(n + 1)}>
              {etapa.proximo} <Icone de={IconArrowRight} />
            </button>
          ) : (
            <button type="button" className={botao.principal} onClick={() => ir(0)}>
              <Icone de={IconRotate} /> Ver de novo
            </button>
          )}
          {n > 0 && (
            <button type="button" className={botao.discreto} onClick={() => ir(n - 1)}>
              <Icone de={IconArrowLeft} /> Voltar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
