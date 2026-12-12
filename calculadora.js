function calcularKwh(potenciaWatts,horasPorDia,diasPorMes) {
	const kwh = (potenciaWatts * horasPorDia * diasPorMes)/1000;
	return kwh;
}

function calcularCusto(kwh, tarifaKwh){
	const custo = kwh * tarifaKwh;
	return custo;
}

function dicaEconomica(kwh){
	if(kwh > 100){
		return 'Reduza o consumo! Não deixe ligado o que não estiver usando!';
	} else{
		return 'Consumo aceitável! Continue economizando energia!';
	} //Fecha bloco if-else.
}

const botao = document.getElementById('btnCalcular');
const divResultado = document.getElementById('resultado');

botao.addEventListener('click', () => {
		const potencia = Number(document.getElementById('potencia').value);
		const horas = Number(document.getElementById('horas').value);
		const dias = Number(document.getElementById('dias').value);
		const tarifa = Number(document.getElementById('tarifa').value);
	if(potencia>0 && horas>0 && dias>0 && tarifa>0){
		const totalKwh = calcularKwh(potencia, horas, dias);
		const totalCusto = calcularCusto(totalKwh, tarifa);
		const mensagemDica = dicaEconomica(totalKwh);
		divResultado.innerHTML = `
			<p>Consumo: ${totalKwh.toFixed(2)} Kwh</p>
			<p>Custo: R$ ${totalCusto.toFixed(2)}</p>
			<p>Dica: ${mensagemDica}</p>
		`;
	} else{
	divResultado.innerHTML = `
	<p>ERRO! Inserir valores acima de 0 e não deixar campos em branco.</p>
	`;}
});