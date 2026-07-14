import {useGetNewMockQuizQuery} from "../../store/api/trainerApi.ts";

function TrainerTrainerPage() {
    const {data} = useGetNewMockQuizQuery({specialization: 1});

    console.log(data);
    return (
        <div>
            Trainer Page!
        </div>
    );
}

export default TrainerTrainerPage;