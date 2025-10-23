function calcularPromedio() {
    const inputs = document.querySelectorAll('.remuneracion');
    const annualAverages = [0, 0, 0, 0, 0];

    // Calcular promedios anuales
    inputs.forEach(input => {
        const year = parseInt(input.getAttribute('data-year')) - 1;
        const value = parseFloat(input.value) || 0;
        annualAverages[year] += value;
    });

    for (let i = 0; i < annualAverages.length; i++) {
        annualAverages[i] /= 12;
    }

    // Calcular promedio total
    const totalSum = annualAverages.reduce((sum, avg) => sum + avg, 0);
    const totalAverage = totalSum / 5;

    document.getElementById('result').innerText = `El promedio total es: ${totalAverage.toFixed(2)}`;
}