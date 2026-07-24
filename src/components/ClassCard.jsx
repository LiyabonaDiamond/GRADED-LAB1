export default function ClassCard(props){
    const { id, name, trainer, slots, onBooking } = props;

    return(
        <div className="class-card">
            <h2>{name}</h2>
            <p>Trainer: {trainer}</p>
            <p>Available slots: {slots}</p>
            {slots === 0 ? (
                <button disabled>Fully Booked</button>
            ) : (
                <button onClick={() => onBooking(id)}>Book</button>
            )}
        </div>
    );
}