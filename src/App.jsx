import { useEffect, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';

const PHONE = '5575999193095';
const MAP_URL = 'https://www.google.com/maps/place/Hotel+santo+amaro/@-10.667543,-39.5025691,17z/data=!4m13!1m2!2m1!1zSG90w6lpcw!3m9!1s0x7129bee7873abd1:0x381f4c22dafb9cd7!5m2!4m1!1i2!8m2!3d-10.667543!4d-39.4978055';
const rooms = [
  { id: 'individual', name: 'Quarto Individual Executivo', category: 'individual', guests: '1 hóspede · cama individual', image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=85', label: 'Praticidade', text: 'Um espaço funcional e tranquilo para descansar depois de um dia de trabalho ou estrada.', features: ['Ar-condicionado', 'Wi-Fi', 'Banheiro privativo', 'TV'] },
  { id: 'casal', name: 'Quarto Casal Conforto', category: 'casal', guests: 'Até 2 hóspedes · cama de casal', image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85', label: 'Para relaxar', text: 'Um ambiente agradável para desacelerar e aproveitar uma noite de descanso a dois.', features: ['Cama de casal', 'Ar-condicionado', 'Frigobar e TV', 'Wi-Fi'] },
  { id: 'duplo', name: 'Quarto Duplo Solteiro', category: 'familia', guests: '2 hóspedes · camas de solteiro', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85', label: 'Versátil', text: 'Uma opção prática para colegas, amigos ou familiares que viajam juntos.', features: ['Duas camas', 'Ar-condicionado', 'Banheiro privativo', 'Wi-Fi'] },
  { id: 'familia', name: 'Suíte Família / Triplo', category: 'familia', guests: '3 a 4 hóspedes · configuração flexível', image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=900&q=85', label: 'Mais espaço', text: 'Acomodação espaçosa para famílias e pequenos grupos em viagem pela região.', features: ['Configuração flexível', 'Ar-condicionado', 'Banheiro privativo', 'Frigobar e TV'] },
];
const amenities = [
  ['⌁', 'Wi-Fi', 'Consulte a equipe sobre a disponibilidade de conexão durante sua estadia.'],
  ['✳', 'Climatização', 'Pergunte sobre as opções de quarto e conforto disponíveis.'],
  ['☼', 'Café da manhã', 'Confirme horários e condições diretamente com o hotel.'],
  ['⌖', 'Localização central', 'Fácil acesso no Centro de Cansanção, Bahia.'],
];
const faqs = [
  ['Como consulto tarifas e disponibilidade?', 'Envie seu período e tipo de acomodação pelo formulário. A equipe do hotel confirma os valores e a disponibilidade pelo WhatsApp.'],
  ['O pedido pelo site confirma a reserva?', 'Não. O formulário inicia uma consulta e abre uma conversa no WhatsApp. A reserva só fica confirmada após o retorno do hotel.'],
  ['O café da manhã está incluído?', 'As condições podem variar. Fale diretamente com a equipe para confirmar o que está incluído na tarifa.'],
  ['Como encontro o hotel?', 'O hotel fica na Rua Senhora de Santana, Centro, Cansanção - BA. Use o botão de rota para abrir a localização no Google Maps.'],
];
const today = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
const nextDay = (date) => {
  const [year, month, day] = date.split('-').map(Number);
  const value = new Date(year, month - 1, day + 1);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
};
const displayDate = (value) => value ? value.split('-').reverse().join('/') : '';
const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

function Action({ children, onClick, href, kind = 'primary', className = '', type = 'button' }) {
  const variant = kind === 'outline' ? 'secondary' : 'primary';
  const classes = `action action-${kind} ${className}`.trim();
  if (href) return <a className={classes} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{children}</a>;
  return <Button label={children} variant={variant} onClick={onClick} type={type} className={classes} />;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [dates, setDates] = useState({ checkin: today(), checkout: nextDay(today()) });
  const [room, setRoom] = useState('Quarto Casal Conforto');
  const [guestCount, setGuestCount] = useState('2 pessoas');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    document.title = 'Hotel Santo Amaro | Cansanção, Bahia';
    const onKey = (event) => { if (event.key === 'Escape') { setModalOpen(false); setMenuOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openReservation = (roomName) => {
    if (roomName) setRoom(roomName);
    setModalOpen(true);
    setMenuOpen(false);
    setNotice('');
  };
  const setCheckin = (value) => setDates({ checkin: value, checkout: dates.checkout <= value ? nextDay(value) : dates.checkout });
  const submitReservation = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim().slice(0, 120);
    const phone = String(data.get('phone') || '').trim().slice(0, 30);
    const observation = String(data.get('observation') || '').trim().slice(0, 1000);
    if (!name || !phone || dates.checkout <= dates.checkin) return;
    const message = ['Olá! Gostaria de consultar uma reserva no Hotel Santo Amaro (Cansanção - BA):', '', `Nome: ${name}`, `Telefone: ${phone}`, `Acomodação: ${room}`, `Entrada: ${displayDate(dates.checkin)}`, `Saída: ${displayDate(dates.checkout)}`, `Hóspedes: ${guestCount}`, ...(observation ? [`Observação: ${observation}`] : []), '', 'Aguardo a confirmação de disponibilidade e valores.'].join('\n');
    const whatsappUrl = wa(message);
    const whatsappWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setModalOpen(false);
    setNotice(whatsappWindow
      ? 'O WhatsApp foi aberto. Sua solicitação ainda precisa ser confirmada pelo hotel.'
      : 'O navegador bloqueou a abertura do WhatsApp. Permita pop-ups ou use o botão de WhatsApp na página.');

    const record = { name, phone, checkin: dates.checkin, checkout: dates.checkout, room_type: room, guests: guestCount };
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (supabaseUrl && supabaseKey) {
      try {
        const response = await fetch(`${supabaseUrl}/rest/v1/reservation_requests`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}`, Prefer: 'return=minimal' },
          body: JSON.stringify(record),
        });
        if (!response.ok) throw new Error(`Supabase ${response.status}`);
      } catch (error) {
        console.error('Não foi possível registrar o pedido no Supabase:', error);
        setNotice('O WhatsApp foi aberto, mas não foi possível registrar o pedido no sistema.');
      }
    }
  };

  return <>
    <div className="topline"><div className="shell topline-inner"><span>⌖ &nbsp;Cansanção, Bahia</span><a href={wa('Olá! Gostaria de informações sobre hospedagem no Hotel Santo Amaro.')}>Atendimento direto pelo WhatsApp <span aria-hidden="true">↗</span></a></div></div>
    <header className="site-header"><div className="shell nav-wrap">
      <a className="brand" href="#inicio" aria-label="Hotel Santo Amaro, início"><span className="brand-mark">SA</span><span><strong>Hotel Santo Amaro</strong><small>CANSANÇÃO · BAHIA</small></span></a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Fechar navegação' : 'Abrir navegação'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">{[['O hotel','#sobre'],['Acomodações','#acomodacoes'],['Experiência','#experiencia'],['Localização','#localizacao']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<Action onClick={() => openReservation()} className="nav-cta">Consultar estadia <span>↗</span></Action></nav>
    </div></header>

    <main>
      <section className="hero" id="inicio"><div className="hero-image"/><div className="hero-shade"/><div className="shell hero-inner"><p className="eyebrow light"><span/> HOSPITALIDADE NO SERTÃO BAIANO</p><h1>Seu tempo em<br/><em>Cansanção</em>, com<br/>mais tranquilidade.</h1><p className="hero-copy">Um lugar acolhedor para fazer uma pausa, descansar e aproveitar sua viagem pelo interior da Bahia.</p><div className="hero-actions"><Action onClick={() => openReservation()}>Consultar disponibilidade <span>↗</span></Action><a className="text-link light-link" href="#acomodacoes">Conhecer os quartos <span>↓</span></a></div><div className="hero-caption"><span>10°40'03.2"S · 39°29'52.1"W</span><span>CANSANÇÃO, BAHIA</span></div></div><a className="hero-side-link" href={MAP_URL}>ENCONTRE-NOS NO MAPA ↗</a></section>

      <section className="intro section-space" id="sobre"><div className="shell intro-grid"><div><p className="eyebrow">UMA PAUSA BEM-VINDA</p><h2>O essencial para<br/>se sentir <em>bem.</em></h2></div><div className="intro-copy"><p className="lead">No caminho ou no destino, receba um atendimento próximo e encontre um espaço para recarregar as energias.</p><p>O Hotel Santo Amaro fica no Centro de Cansanção, com opções de hospedagem para viagens de trabalho, visitas à região e momentos de descanso. Consulte nossa equipe para conhecer as acomodações, valores e serviços disponíveis.</p><a href="#localizacao" className="underlined-link">Veja como chegar <span>↗</span></a></div></div><div className="shell intro-photo"><img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1800&q=85" alt="Ambiente acolhedor de hotel" loading="lazy"/><div className="photo-note"><span>01 / ESTADIA</span><strong>Conforto que acompanha<br/>o seu ritmo.</strong></div></div></section>

      <section className="rooms-section section-space" id="acomodacoes"><div className="shell"><div className="section-heading"><div><p className="eyebrow">ESCOLHA SUA ESTADIA</p><h2>Acomodações</h2></div><p>Veja algumas opções e fale com a equipe para confirmar configurações, disponibilidade e tarifas.</p></div><div className="room-filters" role="group" aria-label="Filtrar acomodações">{[['all','Todas'],['individual','Individual'],['casal','Casal'],['familia','Duplo e família']].map(([key,label])=><button key={key} className={filter===key?'filter-pill selected':'filter-pill'} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}</button>)}</div><div className="room-grid">{rooms.filter(item=>filter==='all'||item.category===filter).map((item,index)=><article className="room-card" key={item.id}><div className="room-image"><img src={item.image} alt={item.name} loading="lazy"/><span>{item.label}</span><small>0{index+1}</small></div><div className="room-info"><p className="room-capacity">{item.guests}</p><h3>{item.name}</h3><p className="room-copy">{item.text}</p><ul>{item.features.map(feature=><li key={feature}><span>✓</span>{feature}</li>)}</ul><div className="room-bottom"><span>Tarifa sob consulta</span><button onClick={()=>openReservation(item.name)}>Consultar <span>↗</span></button></div></div></article>)}</div><div className="room-footnote"><span>?</span><p>Precisa de ajuda para escolher? Conte à equipe sobre sua viagem.</p><Action kind="outline" href={wa('Olá! Gostaria de ajuda para escolher uma acomodação no Hotel Santo Amaro.')}>Fale com a recepção ↗</Action></div></div></section>

      <section className="experience section-space" id="experiencia"><div className="shell"><div className="section-heading"><div><p className="eyebrow">SIMPLES E ACOLHEDOR</p><h2>Uma estadia<br/>do seu jeito.</h2></div><p>Planeje os detalhes da sua hospedagem diretamente com quem vai receber você.</p></div><div className="amenities-grid">{amenities.map(([symbol,title,text],index)=><article className="amenity" key={title}><span className="amenity-index">0{index+1}</span><div className="amenity-symbol">{symbol}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="breakfast"><div className="breakfast-photo"><img src="https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85" alt="Mesa de café da manhã" loading="lazy"/></div><div className="breakfast-copy"><p className="eyebrow light">SABORES DA MANHÃ</p><h2>Um bom dia<br/>começa com<br/><em>calma.</em></h2><p>Consulte a equipe sobre o café da manhã, horários e o que está incluído na sua tarifa. As informações podem variar conforme a acomodação e a data.</p><Action kind="outline" href={wa('Olá! Poderiam me informar sobre o café da manhã e os serviços disponíveis?')}>Perguntar à equipe ↗</Action></div></section>

      <section className="location section-space" id="localizacao"><div className="shell location-grid"><div><p className="eyebrow">NO CORAÇÃO DA CIDADE</p><h2>Chegue com<br/>facilidade.</h2><p className="location-copy">Rua Senhora de Santana, Centro<br/>Cansanção — Bahia · CEP 48840-000</p><div className="location-actions"><Action href={MAP_URL}>Traçar rota no Maps ↗</Action><a className="underlined-link" href={wa('Olá! Gostaria de confirmar como chegar ao Hotel Santo Amaro.')}>Tirar uma dúvida</a></div></div><div className="map-card"><iframe title="Mapa do Hotel Santo Amaro em Cansanção" src="https://maps.google.com/maps?q=-10.667543,-39.4978055&hl=pt-br&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><span>10°40'03.2"S · 39°29'52.1"W</span></div></div></section>

      <section className="faq-section section-space"><div className="shell faq-grid"><div><p className="eyebrow">ANTES DE VIAJAR</p><h2>Dúvidas<br/>frequentes.</h2><p>Não encontrou o que procura? Nossa equipe pode ajudar.</p><a className="underlined-link" href={wa('Olá! Tenho uma dúvida sobre minha estadia no Hotel Santo Amaro.')}>Fale com a recepção ↗</a></div><div className="faq-list">{faqs.map(([question,answer],index)=><article className={faqOpen===index?'faq-item opened':'faq-item'} key={question}><button aria-expanded={faqOpen===index} onClick={()=>setFaqOpen(faqOpen===index?-1:index)}><span>{question}</span><span className="faq-plus">{faqOpen===index?'−':'+'}</span></button>{faqOpen===index&&<p>{answer}</p>}</article>)}</div></div></section>

      <section className="closing"><div className="shell closing-inner"><p className="eyebrow light">SUA PRÓXIMA PAUSA COMEÇA AQUI</p><h2>Vai passar por<br/><em>Cansanção?</em></h2><p>Consulte disponibilidade e planeje sua estadia com nossa equipe.</p><Action onClick={()=>openReservation()}>Fazer uma consulta <span>↗</span></Action></div></section>
    </main>

    <footer className="footer"><div className="shell footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">SA</span><span><strong>Hotel Santo Amaro</strong><small>CANSANÇÃO · BAHIA</small></span></a><p>Uma pausa acolhedora<br/>no sertão baiano.</p><div className="footer-links"><a href="#acomodacoes">Acomodações</a><a href="#localizacao">Como chegar</a><a href={wa('Olá! Gostaria de falar com o Hotel Santo Amaro.')}>WhatsApp ↗</a><a href="admin.html">Acesso administrativo</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Hotel Santo Amaro · Cansanção, Bahia</span><span>As consultas dependem de confirmação pelo hotel.</span></div></footer>
    <a className="whatsapp-float" href={wa('Olá! Vim pelo site e gostaria de consultar uma estadia no Hotel Santo Amaro.')} aria-label="Falar com o Hotel Santo Amaro pelo WhatsApp" target="_blank" rel="noopener noreferrer"><span>WA</span></a>

    {notice&&!modalOpen&&<div className="notice" role="status">{notice}<button aria-label="Fechar aviso" onClick={()=>setNotice('')}>×</button></div>}
    {modalOpen&&<div className="modal-backdrop" onMouseDown={(event)=>{if(event.target===event.currentTarget)setModalOpen(false);}}><section className="reservation-modal" role="dialog" aria-modal="true" aria-labelledby="reservation-title"><button className="modal-close" aria-label="Fechar" onClick={()=>setModalOpen(false)}>×</button><p className="eyebrow">FALE DIRETAMENTE COM A EQUIPE</p><h2 id="reservation-title">Vamos planejar<br/>sua estadia.</h2><p className="modal-intro">Envie seus dados para iniciar uma consulta. O hotel confirmará disponibilidade e valores.</p><form onSubmit={submitReservation}><label>Acomodação<select value={room} onChange={event=>setRoom(event.target.value)}>{rooms.map(item=><option key={item.id}>{item.name}</option>)}<option>Outra / Preciso de orientação</option></select></label><div className="form-row"><label>Check-in<input type="date" required min={today()} value={dates.checkin} onChange={event=>setCheckin(event.target.value)}/></label><label>Check-out<input type="date" required min={nextDay(dates.checkin)} value={dates.checkout} onChange={event=>setDates({...dates,checkout:event.target.value})}/></label></div><label>Hóspedes<select value={guestCount} onChange={event=>setGuestCount(event.target.value)}><option>1 pessoa</option><option>2 pessoas</option><option>3 pessoas</option><option>4 ou mais pessoas</option></select></label><label>Seu nome<input name="name" autoComplete="name" maxLength="120" required placeholder="Como podemos chamar você?"/></label><label>Telefone / WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength="30" required placeholder="(75) 99999-9999"/></label><label>Observações <span>(opcional)</span><textarea name="observation" rows="2" maxLength="1000" placeholder="Conte algum detalhe importante da viagem"/></label><button className="submit-reservation" type="submit">Enviar consulta pelo WhatsApp <span>↗</span></button><small className="form-note">Sem cobrança pelo site · A solicitação não confirma a reserva.</small></form></section></div>}
  </>;
}

export default App;
