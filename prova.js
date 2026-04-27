
const SUPABASE_URL = 'https://padmirwkguzcnrubtuxq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Rf7N1-GEuPRBkhiY-oCoJg_l9OGcWqp';

const URL_VEICULOS = `${SUPABASE_URL}/rest/v1/veiculos`;
const URL_MOTORISTAS = `${SUPABASE_URL}/rest/v1/motoristas`;
const URL_ENTREGAS = `${SUPABASE_URL}/rest/v1/entregas`;

const HEADERS = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};



async function postVeiculo(id, placa, modelo) {
    try {
        const res = await fetch(URL_VEICULOS, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ id, placa, modelo })
        });
        const data = await res.json();
        console.log("Veículo cadastrado:", data);
    } catch (err) { console.error("Erro no Veículo:", err); }
}

async function postMotorista(id, nome, cnh) {
    try {
        const res = await fetch(URL_MOTORISTAS, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ id, nome, cnh })
        });
        const data = await res.json();
        console.log("Motorista cadastrado:", data);
    } catch (err) { console.error("Erro no Motorista:", err); }
}


async function postEntrega(destino, veiculoId, motoristaId) {
    try {
        const res = await fetch(URL_ENTREGAS, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({
                destino: destino,
                veiculo_id: veiculoId,
                motorista_id: motoristaId,
                status: 'pendente' 
            })
        });
        const data = await res.json();
        console.log("Entrega criada:", data);
    } catch (err) {
        console.error("Erro no POST:", err);
    }
}


async function getEntregas(status = null) {
    try {
        let endpoint = `${URL_ENTREGAS}?select=*,veiculos(placa,modelo),motoristas(nome)`;
        
        if (status) {
            endpoint += `&status=eq.${status}`;
        }

        const res = await fetch(endpoint, { headers: HEADERS });
        const data = await res.json();
        console.log(`Lista de entregas (${status || 'todas'}):`, data);
    } catch (err) {
        console.error("Erro no GET:", err);
    }
}


async function updateStatus(id, novoStatus) {
    try {
        const res = await fetch(`${URL_ENTREGAS}?id=eq.${id}`, {
            method: 'PATCH',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ status: novoStatus })
        });
        const data = await res.json();
        console.log("Status atualizado:", data);
    } catch (err) {
        console.error("Erro no PATCH:", err);
    }
}


async function deleteEntrega(id) {
    try {
        const res = await fetch(`${URL_ENTREGAS}?id=eq.${id}`, {
            method: 'DELETE',
            headers: { ...HEADERS, 'Prefer': 'return=representation' }
        });
        const data = await res.json();
        console.log("Entrega deletada:", data);
    } catch (err) {
        console.error("Erro no DELETE:", err);
    }
}




 //postVeiculo(1, "ABC-1234", "Fiat Fiorino");
 //postMotorista(1, "Arthur Silva", "12345678910");


// postEntrega("Rua das Flores, 100", 1, 1);


// getEntregas();            
// getEntregas('pendente');  


// updateStatus(1, 'em rota');

// PASSO 5: Deletar
// deleteEntrega(1);