const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const prompt = document.getElementById('prompt');
const surpriseButton = document.getElementById('surpriseButton');

const variants = [
  {
    title: 'La página de Manuela',
    subtitle: 'Mandá por WhatsApp lo que quieras que haga y yo voy cambiando esta web.',
    prompt: '“Cambiá el color de fondo a lavanda y hacé el botón más elegante.”'
  },
  {
    title: 'Manuela, edición express',
    subtitle: 'Pedí una idea, un cambio visual o un ajuste de estilo. Sparky lo traduce en web.',
    prompt: '“Hacela más cálida, con un tono crema y detalles coral.”'
  },
  {
    title: 'Una web que conversa',
    subtitle: 'Esta demo existe para mostrar cambios simples, lindos y rápidos desde WhatsApp.',
    prompt: '“Poné un look nocturno y que el botón tenga más presencia.”'
  }
];

let index = 0;
surpriseButton?.addEventListener('click', () => {
  index = (index + 1) % variants.length;
  const current = variants[index];
  title.textContent = current.title;
  subtitle.textContent = current.subtitle;
  prompt.textContent = current.prompt;
});
