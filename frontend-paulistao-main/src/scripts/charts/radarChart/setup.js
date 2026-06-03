export function setupRadarChart(dataRanking, dataGoals) { 
    const labels = dataRanking.points;
    const data = {
    labels: [
        'Pontos',
        'Vitórias',
        'Empate',
        'DDerrotas',
        'Gols Marcados',
        'Gols contra',
        'Saldo de gols'
    ],
    datasets: [{
        label: 'Palmeiras',
        data: dataRanking.points,
        fill: true,
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgb(255, 99, 132)',
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(255, 99, 132)'
    }, {
        label: 'Novorizontino',
        data: dataRanking.points,
        fill: true,
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgb(54, 162, 235)',
        pointBackgroundColor: 'rgb(54, 162, 235)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(54, 162, 235)'
    }]
};

    const config = {
    type: 'radar',
    data: data,
    options: {
        elements: {
            line: {
                borderWidth: 3
            }
        }
    },
};
    return config;
}