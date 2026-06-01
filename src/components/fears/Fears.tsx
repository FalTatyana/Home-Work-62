import './Fears.css'

const Fears = () => {
    return (
        <div className='fearsWrapper'>
            <div className="fearsText">
                <h3 className='fearsTitle'>Тревожные мысли которые знакомы каждому</h3>
                <p className='cardText'>Ты не один. Эти мысли нормальны, но нельзя позволять управлять им твоей жизнью.</p>
            </div>
            <div className="cardWrapper">
                <div className="card">
                    <div className="cardImg"><i className="bi bi-robot iconFears"></i></div>
                    <h4 className='cardTitle'>ИИ заменит меня</h4>
                    <p className='cardText'>Кажется, что нейросети делают работу быстрее и лучше.</p>
                </div>
                <div className="card">
                    <div className="cardImg"><i className="bi bi-person-fill-slash iconFears"></i></div>
                    <h4 className='cardTitle'>Я недостаточно хорош</h4>
                    <p className='cardText'>Постоянное сравнение с другими разработчиками вызывает тревогу.</p>
                </div>
                <div className="card">
                    <div className="cardImg"><i className="bi bi-clock iconFears"></i></div>
                    <h4 className='cardTitle'>Я отстаю от мира</h4>
                    <p className='cardText'>Новые технологии появляются каждый день и я не успеваю из изучать.</p>
                </div>
                <div className="card">
                    <div className="cardImg"><i className="bi bi-file-earmark-excel-fill iconFears"></i></div>
                    <h4 className='cardTitle'>Моя работа станет не нужной</h4>
                    <p className='cardText'>Компании будет нанимать меньше разработчиков.</p>
                </div>
                <div className="card">
                    <div className="cardImg"><i className="bi bi-ban iconFears"></i></div>
                    <h4 className='cardTitle'>Я не понимаю что делать дальше.</h4>
                    <p className='cardText'>Не ясно какой путь выбрать и на чем сфокусироваться.</p>
                </div>
                <div className="card">
                    <div className="cardImg"><i className="bi bi-battery-low iconFears"></i></div>
                    <h4 className='cardTitle'>Я выгораю</h4>
                    <p className='cardText'>Нет сил учиться, работать и вообще что-либо делать.</p>
                </div>
            </div>
        </div>
    )
}

export default Fears