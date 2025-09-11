import './Article.css';
import male from '../img/male.png';
import female from '../img/female.png';

function Article(props) {
    //let { title, content } = props;
    let { db } = props;
    return (
        <article>

            <div className='app'>
                {
                    Object.keys(db).map(elem => {
                        return (
                            <div className='card'key={elem}>
                                <img src={db[elem].photo} alt="Photo" />
                                <div className='name'>{db[elem].name} {db[elem].surname}</div>
                                <div className='gender'>
                                    <img src={db[elem].pol === 'male' ? male : female} alt="Gender" />
                                </div>
                                {/* <div className='gender'>
                                    <img src={db[elem].pol === 'male' ? male : female} alt="Gender" />
                                </div> */}
                                <div className='age'>{db[elem].age}</div>
                            </div>
                        )
                    })
                }

                {/* <div className='card'>
                    <img src={db.photo} alt="Photo" />
                    <div className='name'>{db.name} {db.surname}</div>
                    <div className='gender'>
                        <img src={gender} alt="Gender" />
                    </div>
                    <div className='age'>{db.age}</div>
                </div> */}

            </div>

            <div>
                {/* <h1 style={{color:"darkblue",fontSize:"40px"}}>{title}</h1>
            {content} */}
                {/* < h2>общие принципы работы (x86 CPU FAQ 1.0)</h2>
                <p>
                    <em>Наверное</em>, наиболее точно причину появления данного материала можно сформулировать так: «даже не столько нужно, чтобы он был — сколько странно, что его до сих пор не было». И действительно: в комментариях к результатам тестов, мы постоянно оперируем такими понятиями как «ёмкость кэша», «скорость процессорной шины», «поддержка расширенных наборов инструкций», но единой статьи, в которой были бы собраны разъяснения всех этих терминов — на сайте нет.
                </p>
                <p><b>Такое упущение</b>, разумеется, следовало устранить. Данная статья с подзаголовком «x86 CPU FAQ» и является попыткой сделать это. Разумеется, некоторые её разделы могут быть отнесены не только к процессорам архитектуры x86, и не только с десктопным (предназначенным для установки в ПК) их вариантам, однако вот уж на такой глобализм мы совершенно точно не замахиваемся. Поэтому просьба помнить, что в рамках данного материала, если в явной форме не указано иное, слово «процессор» обозначает «процессор архитектуры x86, предназначенный для установки в десктопы». Возможно, в процессе дальнейшего совершенствования и расширения, появятся в статье разделы, посвящённые серверным CPU или даже процессорам других архитектур, но это уже дело будущего… Оглавление
                </p>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Inventore quibusdam saepe debitis sed vel, et incidunt blanditiis ipsum quidem fugit odio doloremque quaerat quod, ratione adipisci molestias? Atque, nemo soluta.</p>
                
                 */}
            </div>

        </article>
    )
}

Article.defaultProps =
{
    title: "Заголовок статьи",
    content: "Содержимое статьи"
};

export default Article;