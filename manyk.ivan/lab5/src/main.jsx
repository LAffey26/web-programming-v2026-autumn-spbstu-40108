import * as React from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

const books = [
  {
    id: 'captain',
    author: 'А. С. Пушкин',
    title: 'Капитанская дочка',
    description:
      'Молодой Пётр Гринёв отправляется на службу и попадает в небольшую Белогорскую крепость. ' +
      'Там он знакомится с Машей Мироновой, дочерью коменданта. ' +
      'Спокойную жизнь гарнизона нарушает восстание под предводительством Емельяна Пугачёва. ' +
      'Пётр оказывается перед выбором между собственной безопасностью и верностью присяге. ' +
      'А Маше предстоит проявить решимость, чтобы помочь человеку, которого она любит.',
  },
  {
    id: 'fathers',
    author: 'И. С. Тургенев',
    title: 'Отцы и дети',
    description:
      'Аркадий Кирсанов возвращается домой после учёбы и привозит с собой друга Евгения Базарова. ' +
      'Базаров отвергает привычные авторитеты и спорит со старшими Кирсановыми об искусстве, науке и устройстве общества. ' +
      'Аркадий поначалу разделяет его взгляды, но постепенно начинает искать собственный путь. ' +
      'Знакомство с Анной Одинцовой заставляет Базарова столкнуться с чувствами, которые не вписываются в его убеждения. ' +
      'Через эти встречи Тургенев показывает, как расходятся взгляды поколений и как жизнь меняет даже твёрдые принципы.',
  },
  {
    id: 'hero',
    author: 'М. Ю. Лермонтов',
    title: 'Герой нашего времени',
    description:
      'Роман рассказывает о Григории Печорине, молодом офицере, который служит на Кавказе. ' +
      'В начале читатель узнаёт о нём со слов других людей, а затем получает возможность прочитать его дневник. ' +
      'Печорин внимательно наблюдает за собой и окружающими, но часто вмешивается в чужую жизнь из любопытства или скуки. ' +
      'Его поступки приносят страдания людям, к которым он сам испытывает интерес. ' +
      'Разные точки зрения помогают увидеть, насколько непросто дать однозначную оценку этому герою.',
  },
];

function BookCard({book}) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <article className="book">
      <div className={`cover cover-${book.id}`}>
        <span>{book.author}</span>
        <strong>{book.title}</strong>
      </div>
      <div className="book-info">
        <h2>{book.title}</h2>
        <div className="description-box" data-expanded={expanded}>
          <p className="description" data-testid="book-description">
            {book.description}
          </p>
        </div>
        <button
          type="button"
          data-testid="details-toggle"
          onClick={() => setExpanded((previous) => !previous)}
        >
          {expanded ? 'Свернуть' : 'Развернуть'}
        </button>
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <h1>Список книг</h1>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </>
  );
}

const rootElement = document.querySelector('[data-testid="app"]');

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
