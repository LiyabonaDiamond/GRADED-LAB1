import ClassCard from "./ClassCard.jsx"

export default function ClassList(props){
    const { classes, onBooking } = props;

    return(
        <div className="class-list">
            {classes.map((fitnessClass) => (
                <ClassCard
                    key={fitnessClass.id}
                    id={fitnessClass.id}
                    name={fitnessClass.name}
                    trainer={fitnessClass.trainer}
                    slots={fitnessClass.slots}
                    onBooking={onBooking}
                />
            ))}
        </div>
    );
}