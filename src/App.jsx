import React, { useState } from 'react';
import './Global.css'; // Importação do arquivo CSS

const CalculadoraIMC = () => {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (e) => {
    e.preventDefault();
    if (altura > 0 && peso > 0) {
      const altMetros = altura / 100;
      const imc = (peso / (altMetros * altMetros)).toFixed(1);
      
      let info = { imc, classificacao: '', cor: '' };

      if (imc < 18.5) { info.classificacao = 'Abaixo do peso'; info.cor = '#3498db'; }
      else if (imc < 24.9) { info.classificacao = 'Peso normal'; info.cor = '#2ecc71'; }
      else if (imc < 29.9) { info.classificacao = 'Sobrepeso'; info.cor = '#f1c40f'; }
      else if (imc < 34.9) { info.classificacao = 'Obesidade Grau I'; info.cor = '#e67e22'; }
      else { info.classificacao = 'Obesidade Severa'; info.cor = '#e74c3c'; }

      setResultado(info);
    }
  };

  const limparCampos = () => {
    setAltura('');
    setPeso('');
    setResultado(null);
  };

  return (
    <div className="calculadora-container">
      <h2 className="titulo">Balança Digital</h2>
      
      <form onSubmit={calcularIMC}>
        <div className="input-group">
          <label className="label-estilizado">Altura (cm)</label>
          <input 
            type="number" 
            className="input-estilizado"
            value={altura} 
            onChange={(e) => setAltura(e.target.value)} 
            placeholder="Ex: 170"
            required 
          />
        </div>

        <div className="input-group">
          <label className="label-estilizado">Peso (kg)</label>
          <input 
            type="number" 
            className="input-estilizado"
            value={peso} 
            onChange={(e) => setPeso(e.target.value)} 
            placeholder="Ex: 72"
            required 
          />
        </div>

        <button type="submit" className="btn-calcular">Calcular IMC</button>
        <button type="button" onClick={limparCampos} className="btn-limpar">Limpar Tudo</button>
      </form>

      {resultado && (
        <div 
          className="resultado-card" 
          style={{ '--cor-resultado': resultado.cor }}
        >
          <p style={{ margin: 0, color: '#636e72' }}>Seu IMC é</p>
          <h1 className="resultado-valor" style={{ color: resultado.cor }}>
            {resultado.imc}
          </h1>
          <p style={{ margin: 0, fontWeight: 'bold' }}>
            {resultado.classificacao}
          </p>
        </div>
      )}
    </div>
  );
};

export default CalculadoraIMC;