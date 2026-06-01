import './Plan.css'

const Plan = () => {
    return (
        <div className='planWrapper'>
            <div className="planTitleText">
                <h3 className='planTitle'>Твой план действий</h3>
                <p className='planText'>Сфокусируйся на том, что действительно важно.</p>
            </div>

            <div className="contentWrapper">
                <div className="planList">
                    <div className="item">
                        <div className="itemNumberWrapper">
                            <div className="number">1</div>
                        </div>
                        <div className="itemContentWrapper">
                            <h4 className='itemTitle'>Прокачивай основы</h4>
                            <p className='itemText'>HTML, CSS, JS, алгоритмы - фундамент важен всегда.</p>
                        </div>
                    </div>
                    <div className="item">
                        <div className="itemNumberWrapper">
                            <div className="number">2</div>
                        </div>
                        <div className="itemContentWrapper">
                            <h4 className='itemTitle'>Учись эффективно</h4>
                            <p className='itemText'>Практика - теория. Делай проекты, разбирай чужой код.</p>
                        </div>
                    </div>
                    <div className="item">
                        <div className="itemNumberWrapper">
                            <div className="number">3</div>
                        </div>
                        <div className="itemContentWrapper">
                            <h4 className='itemTitle'>Используй ИИ как ассистента</h4>
                            <p className='itemText'>Пусть он помогает, но решения принимай сам!</p>
                        </div>
                    </div>
                    <div className="item">
                        <div className="itemNumberWrapper">
                            <div className="number">4</div>
                        </div>
                        <div className="itemContentWrapper">
                            <h4 className='itemTitle'>Строй личный бренд</h4>
                            <p className='itemText'>Показывай свои работы, пиши, делись опытом.</p>
                        </div>
                    </div>
                </div>
                <div className="cardFocus">
                    <p className='cardFocusTitle'>Фокус, дисциплина и любопытство - твои лучшие инструменты в эпоху ИИ.</p>
                    <p className='cardFocusText'>Ты справишься! Продолжай двигаться <i className="bi bi-suit-heart"></i></p>
                </div>
            </div>
        </div>
    )
}

export default Plan