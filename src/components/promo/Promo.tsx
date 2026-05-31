import './Promo.css'
import PromoImg from '../../assets/Promo-Img.png'

const Promo = () => {
    return (
        <div className="promo">
            <div className="promoText">
                <h1 className='title'>ИИ не заменит программистов.</h1>
                <h2 className='subtitle'>Он изменит их подход к работе.</h2>
                <p className='text'>Страх, неопределенность и сравнение с другими мешают расти. Давай разберемся и выстроим план действий.</p>
            </div>
            <div className="promoImg">
                <img className='img' src={PromoImg} alt="Programmer"/>
            </div>
        </div>
    )
}

export default Promo