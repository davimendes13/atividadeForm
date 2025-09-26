function maskCod() {
    let codigo = document.getElementById("input7").value

    if(codigo[2] != "_" ){
        if(codigo[2] != undefined){

            document.getElementById("input7").value = codigo.slice(0,2) + "_" + codigo[2];
        }
    }
    if(codigo[5] != "/" ){
        if(codigo[5] != undefined){

            document.getElementById("input7").value = codigo.slice(0,5) + "/" + codigo[5];
        }
    }
    if(codigo[6] != "/" ){
        if(codigo[6] != undefined){

            document.getElementById("input7").value = codigo.slice(0,6) + "/" + codigo[6];
        }
    }
    if(codigo[10] != "-" ){
        if(codigo[10] != undefined){

            document.getElementById("input7").value = codigo.slice(0,10) + "-" + codigo[10];
        }
    }
    if(codigo[14] != "." ){
        if(codigo[14] != undefined){

            document.getElementById("input7").value = codigo.slice(0,14) + "." + codigo[14];
        }
    }
    if(codigo[16] != "." ){
        if(codigo[16] != undefined){

            document.getElementById("input7").value = codigo.slice(0,16) + "." + codigo[16];
        }
    }
    
    
}

      
function mascara_telefone (){   
                     
    let maskTel = document.getElementById("telefone").value
    if (maskTel[0]!="(")
    {
        if(maskTel[0]!=undefined)
        {
            document.getElementById("telefone").value="("+maskTel[0];
        }
    }

    if (maskTel[3]!=")")
    {
        if(maskTel[3]!=undefined)
                {
                    document.getElementById("telefone").value=maskTel.slice(0,3)+")"+maskTel[3]
                }
    }

    if (maskTel[9]!="-")
    {
        if(maskTel[9]!=undefined)
        {
            document.getElementById("telefone").value=maskTel.slice(0,9)+"-"+maskTel[9]
        }
    }
}

function maskCnpj(){

    let maskCnpj = document.getElementById("cnpj").value
    if (maskCnpj[2]!=".")
    {
        if(maskCnpj[2]!=undefined)
        {
            document.getElementById("cnpj").value = maskCnpj.slice(0,2) + "." + maskCnpj[2];
        }
    }

    if (maskCnpj[6]!=".")
    {
        if(maskCnpj[6]!=undefined)
        {
            document.getElementById("cnpj").value = maskCnpj.slice(0,6) + "." + maskCnpj[6];
        }
    }

    if (maskCnpj[10]!="/")
    {
        if(maskCnpj[10]!=undefined)
        {
            document.getElementById("cnpj").value = maskCnpj.slice(0,10) + "/" + maskCnpj[10];
        }
    }

    if (maskCnpj[15]!="-")
    {
        if(maskCnpj[15]!=undefined)
        {
            document.getElementById("cnpj").value = maskCnpj.slice(0,15) + "-" + maskCnpj[15];
        }
    }
}

            
            
function maskCep(){ 

    let cep_formatado = document.getElementById("cep").value

    if (cep_formatado[2]!=".")
    {
        if (cep_formatado[2]!=undefined)
        {
            document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
        }
    }
        
    if (cep_formatado[6]!="-")
    {
        if(cep_formatado[6]!=undefined)
        {
            document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
        }
    }

}

function maskCpf() {

    let cpf = document.getElementById("cpf").value

    if (cpf[3]!=".")
    {
        if (cpf[3]!=undefined)
        {
            document.getElementById("cpf").value=cpf.slice(0,3)+"."+cpf[3];
        }
    }

    if (cpf[7]!=".")
    {
        if (cpf[7]!=undefined)
        {
            document.getElementById("cpf").value=cpf.slice(0,7)+"."+cpf[7];
        }
    }
    if (cpf[11]!="-")
    {
        if (cpf[11]!=undefined)
        {
            document.getElementById("cpf").value=cpf.slice(0,11)+"-"+cpf[11];
        }
    }

}

function alert() {  
    alert("Formulário Enviado")
}
            