import './Card.css'


interface CardProps {
    title: string
    photo: string
}


function Card({ title, photo }: CardProps) {
    return (
        <>
            <div className='Card-itens'>
                <div>
                    <img className="photo" src={photo} alt="" />
                </div>
                <div>
                    <h1>{title}</h1>
                </div>
            </div>
        </>
    )
}
export default Card
