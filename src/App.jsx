const asset = (name) => `/assets/${name}.webp`;
const iconAsset = (name) => `/assets/icons/${name}.svg`;

function MenuSection({ id, title, icon, children, className = '' }) {
  return (
    <section className={`menu-card ${className}`} aria-labelledby={id}>
      <h2 id={id}>
        {icon ? <span className="category-icon" aria-hidden="true"><img src={iconAsset(icon)} alt="" width="24" height="24" /></span> : null}
        <span className="category-title">{title}</span>
      </h2>
      <p>{children}</p>
    </section>
  );
}

export function App() {
  return (
    <main className="menu-sheet" aria-label="Cardápio da confraternização de 2026">
      <header className="event-header">
        <div className="brand-header">
          <img className="brand-corner brand-corner-left" src={asset('cabecalho-esquerdo')} alt="" width="245" height="207" />
          <img className="brand-corner brand-corner-right" src={asset('cabecalho-direito')} alt="" width="246" height="207" />
          <img className="brand-logo" src={asset('logo-cartorio-hd')}
            alt="Cartório do 1º Ofício de Notas e Registro de Imóveis — Morrinhos, Goiás"
            width="1254" height="1254" fetchPriority="high" />
        </div>
        <p className="eyebrow">Cardápio da</p>
        <h1><span>Confraternização</span></h1>
        <div className="event-year" aria-label="2026">
          <img src={asset('linha-esquerda')} alt="" />
          <span>2026</span>
          <img src={asset('linha-direita')} alt="" />
        </div>
        <div className="event-details">
          <div className="event-date">
            <img src={iconAsset('calendario')} alt="" width="24" height="24" />
            <time dateTime="2026-11-28">28 de novembro de 2026</time>
          </div>
          <div className="event-location">
            <img src={iconAsset('local')} alt="" width="24" height="24" />
            <p>Recanto da Glória<span>Morrinhos/GO</span></p>
          </div>
        </div>
      </header>
      <div className="menu-grid">
        <div className="menu-column starters">
          <MenuSection id="churrasco" title="Entrada – Churrasco" icon="churrasco" className="barbecue">
            <span className="menu-line">Carnes: picanha, cupim, contrafilé</span>{' '}
            <span className="menu-line">e alcatra • Mandioca cozida •</span>{' '}
            <span className="menu-line">Tulipa de frango • Mandioca frita</span>{' '}
            <span className="menu-line">• Coxinha de frango • Pão de alho</span>{' '}
            <span className="menu-line">• Linguiça toscana • Batata frita •</span>{' '}
            <span className="menu-line">Pernil de porco</span>
          </MenuSection>
          <MenuSection id="frios" title="Entrada – Frios" icon="frios" className="cold-cuts">
            <span className="menu-line">Presunto • Torradinha • Muçarela</span>{' '}
            <span className="menu-line">• Pão sírio • Salaminho •</span>{' '}
            <span className="menu-line">Linguiça calabresa acebolada •</span>{' '}
            <span className="menu-line">Azeitona sem caroço • Torresmo</span>{' '}
            <span className="menu-line">• Ovos de codorna • Mortadela</span>{' '}
            <span className="menu-line">defumada • Palmito • Queijo</span>{' '}
            <span className="menu-line">temperado • Patê de frango e</span>{' '}
            <span className="menu-line">patê de abacaxi</span>
          </MenuSection>
        </div>
        <div className="menu-column main-menu">
          <MenuSection id="almoco" title="Almoço" icon="almoco" className="lunch">
            <span className="menu-line">Arroz • Churrasco</span>{' '}
            <span className="menu-line">• Feijão tropeiro</span>{' '}
            <span className="menu-line">• Filé de tilápia frito</span>{' '}
            <span className="menu-line">• Vinagrete • Maionese</span>{' '}
            <span className="menu-line">• Mandioca cozida • Salada</span>{' '}
            <span className="menu-line">tropical</span>
          </MenuSection>
          <MenuSection id="sobremesas" title="Sobremesas" icon="sobremesas" className="desserts">
            Sorvete e brownie • Pudim
          </MenuSection>
          <MenuSection id="bebidas" title="Bebidas" icon="bebidas" className="drinks">
            <span className="menu-line">Coca-Cola • Guaraná Antarctica •</span>{' '}
            <span className="menu-line">Suco de laranja • Suco de uva •</span>{' '}
            <span className="menu-line">Água em copinho</span>
          </MenuSection>
        </div>
      </div>
      <img className="side-sprig side-sprig-left" src={asset('ramo-esquerdo')} alt="" />
      <img className="side-sprig side-sprig-right" src={asset('ramo-direito')} alt="" />
      <footer className="event-footer" aria-hidden="true">
        <img src={asset('rodape')} alt="" width="687" height="103" />
      </footer>
    </main>
  );
}
