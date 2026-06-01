import './Reallity.css'
import Brain from '../../assets/brain.png'

const Reallity = () => {
    return (
        <div className='reallityWrapper'>
            <div className="reallityText">
                <h3 className='reallityTitle'>Мифы и факты об ИИ</h3>
                <p className='reallitySubtitle'>Давай посмотрим правде в глаза.</p>
            </div>
            <div className="innerWrapper">
                <div className="myths">

                    <div className="mythCard">
                        <div className="iconQuestion"><i className="bi bi-question-square iconReallity"></i></div>
                        <div className="mythsText"><span>Миф: </span>ИИ полностью заменит разработчиков</div>
                        <div className="iconArrow"><i className="bi bi-arrow-right iconReallity"></i></div>
                        <div className="mythText"><span>Факт: </span>Он заменит только тех, кто не умеет с ним работать</div>
                        <div className="iconCheck"><i className="bi bi-check-circle iconReallity"></i></div>
                    </div>

                    <div className="mythCard">
                        <div className="iconQuestion"><i className="bi bi-question-square iconReallity"></i></div>
                        <div className="mythsText"><span>Миф: </span>ИИ пишет код лучше человека</div>
                        <div className="iconArrow"><i className="bi bi-arrow-right iconReallity"></i></div>
                        <div className="mythText"><span>Факт: </span>ИИ генерирует, но не понимает контекст и бизнес логику</div>
                        <div className="iconCheck"><i className="bi bi-check-circle iconReallity"></i></div>
                    </div>

                    <div className="mythCard">
                        <div className="iconQuestion"><i className="bi bi-question-square iconReallity"></i></div>
                        <div className="mythsText"><span>Миф: </span>Учиться больше не нужно</div>
                        <div className="iconArrow"><i className="bi bi-arrow-right iconReallity"></i></div>
                        <div className="mythText"><span>Факт: </span>Учиться нужно, но фокус смещается на логику и архитектуру</div>
                        <div className="iconCheck"><i className="bi bi-check-circle iconReallity"></i></div>
                    </div>

                    <div className="mythCard">
                        <div className="iconQuestion"><i className="bi bi-question-square iconReallity"></i></div>
                        <div className="mythsText"><span>Миф: </span>Все используют ИИ, кроме меня</div>
                        <div className="iconArrow"><i className="bi bi-arrow-right iconReallity"></i></div>
                        <div className="mythText"><span>Факт: </span>Многие используют, но далеко не все эффективно</div>
                        <div className="iconCheck"><i className="bi bi-check-circle iconReallity"></i></div>
                    </div>

                </div>
                <div className="reallityFact">
                    <h4 className='factTitle'>Реальность</h4>
                    <p className='factText'>ИИ - это инструмент. Твоя ценность в мышлении опыте и умении решать сложные задачи.</p>
                    <img className='factImg' src={Brain} alt="brain" />
                </div>
            </div>
        </div>
    )
}

export default Reallity