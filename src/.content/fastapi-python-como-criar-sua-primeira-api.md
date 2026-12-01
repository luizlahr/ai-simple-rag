[Fast API](https://www.rocketseat.com.br/blog/artigos/categoria/fast-api) [Python](https://www.rocketseat.com.br/blog/artigos/categoria/python)

# FastAPI Python: como criar sua primeira API do zero

![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)

Rocketseat

5 min de leitura

![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/9860ce08-4c85-43ff-9aa1-ee5368504d5f/ChatGPT_Image_Jul_1_2026_02_30_18_PM.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4663QDC27F7%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T171436Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJHMEUCIQCcsIksNlz4u4u6AVnRMmjOBclHJ9A%2B0AmHPDmQ4Av0fgIgLDIaQWRv0fraKFDmUUJRUw9qRFs%2F6XWj0F7MS3pN3E8q%2FwMIOBAAGgw2Mzc0MjMxODM4MDUiDGcsJn1CUrUKfSyvjircA%2BeFiq8HGEq60cQescERptlPhNje5RIWEz42NOY6qIQ92ZBubOv1R%2Bys2F9SFWt%2FerHbpZEcCOehv6bvNFwXdEHi5wTGQEifyOnDzr88iKUe3SheiVLH6xw%2FRk41Hl6LasTdH7r0YEWTbSnbcyOFPgO%2Bdp0F25BcoPTCFxON4tw%2BwBzxi3VDWAmtGNZk9kht4tkRr6G7DKQndhac7fBCu08%2FKh6wOx2YQ8O62MkJS7A64GJnw0VciTzTb21%2BKqPS6JW1zlpOk%2F1LOUYO0HySj%2Fn9jZYQVaej%2B6JYGE5kfvS6UZFezWfSLyNBfuaGc013%2BTYtHqsAofcmedhYKv%2BZ9p2N4kVCkg4%2Br5PVeyEhnNCkhnqTJ9LyQDMr8l3cs1x8DdnhCl3WYmU8Is0Q6Ew6uA4Tu5eQw3gysWomUGKgVgOTwTzbI%2FZyaEHG0I5xFFq5AXsbcJuuAFIbFJfCb2sp5P%2Fgwt%2F%2FBsiuOr%2BpUPLHKpJd7chUBb71YVDnaO7I8o2tj5tbts9yEtV%2BzksDsO69BRTDqhJreguIWH%2FWFCU6QbN0WF4xQxtX18NmzpPKzhK6PiubZ7xT3ZmnUz%2F4vOizY3nvM7iNT3wAOXvpoI2VN6Z5HgV9xQ8hH4sgreIjMKjdu9gGOqUBaILGrSeEdwfivyIWgBreDWlj%2BLenJ%2BLpqsjsw19%2FHTOuumo0iSngrmCHP4bf%2FXk677qOafWU2nyJX%2FGoILn0DEV9igyKc2naYs9Co0ViBGNCOqR1fknMK%2Bfk0yO4zy7UPeuQxGkGUaqiFc40kzST7hsKsWnfsh8sSRVQLU7%2BUfcOkGhLsL0PTFVuaqVuvfFO12JcYO2XEWNqasmyOifECfqXoaky&X-Amz-Signature=66a9de65340b4fc3a5ef7265b9eff8f924d44622d935795948b3a4a045455c02&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Ffastapi-python-como-criar-sua-primeira-api&w=3840&q=75)

1Próximo

O que é o FastAPI e por que ele ganhou espaço

Conheça o Rocketseat Para Empresas

Oferecemos soluções personalizadas para empresas de todos os portes.

[Saiba mais](https://rocketseat.com.br/para-empresas?utm_source=blog&utm_medium=organic&utm_term=para-empresas&utm_content=banner-simplified)

Chega um momento no aprendizado de Python em que surge a pergunta natural: e se essa lógica que eu escrevi precisasse ser acessada por um app mobile, por um frontend em React ou por outro serviço? É nesse momento que entra a necessidade de expor código Python como uma API, e é aí que o FastAPI se tornou uma das primeiras escolhas de quem está começando.

A dúvida comum é por onde começar. Existem várias formas de criar uma API em Python, e é fácil se perder entre tutoriais que misturam conceitos de frameworks diferentes ou que pulam etapas importantes, como validação de dados e documentação automática.

Vem comigo entender o FastAPI, como criar uma API funcional desde o primeiro endpoint até rotas assíncronas e validação de dados, e como organizar esse projeto de um jeito que já nasce próximo do que se usa em produção.

### [O que é o FastAPI e por que ele ganhou espaço](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#5d05bfdd7a0d83edbc80017eab463fec "O que é o FastAPI e por que ele ganhou espaço") O que é o FastAPI e por que ele ganhou espaço

FastAPI é um framework para construção de APIs em Python que se apoia em dois pilares: tipagem estática (via type hints do próprio Python) e suporte nativo a código assíncrono. Isso permite que ele valide dados automaticamente, gere documentação interativa sem esforço extra e tenha uma performance próxima de frameworks escritos em linguagens compiladas, quando usado com um servidor ASGI como o Uvicorn.

Diferente de frameworks mais antigos, o FastAPI foi desenhado depois que o ecossistema Python já tinha suporte maduro a `async`/`await`, então ele aproveita isso desde a base, em vez de adicionar suporte assíncrono como uma camada extra.

### [Criando sua primeira API com FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#16b5bfdd7a0d83f1aed98172351d4f27 "Criando sua primeira API com FastAPI") Criando sua primeira API com FastAPI

O primeiro passo é instalar o framework e um servidor ASGI para rodar a aplicação.

```bash

# Instala o FastAPI e o Uvicorn (servidor que executa a aplicação)
pip install fastapi uvicorn
```

Com as dependências instaladas, o próximo passo é criar o primeiro endpoint.

```python

# arquivo: main.py
# Aplicação mínima com um único endpoint

from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def ler_raiz():
    """Endpoint inicial, só para confirmar que a API está no ar."""
    return {"mensagem": "API rodando com FastAPI"}
```

Para rodar essa aplicação localmente:

```bash

# --reload reinicia o servidor automaticamente a cada alteração no código
uvicorn main:app --reload
```

A partir daí, a aplicação já responde em `http://127.0.0.1:8000` e a documentação interativa fica disponível automaticamente em `http://127.0.0.1:8000/docs`, gerada a partir do próprio código, sem necessidade de escrever nada a mais.

### [Validação de dados com Pydantic](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#03f5bfdd7a0d832c82a081f85fd1f589 "Validação de dados com Pydantic") Validação de dados com Pydantic

Um dos motivos do FastAPI ser tão usado é a integração com o [Pydantic](https://pydantic.dev/?utm_source=blog&utm_medium=organic&utm_campaign=artigo&utm_content=fastapi-python-como-criar-sua-primeira-api) para validar o formato dos dados recebidos e enviados pela API, evitando checagens manuais de tipo e formato.

```python

# arquivo: main.py
# Endpoint que recebe dados de um usuário e valida o formato automaticamente

from fastapi import FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()

class UsuarioCriacao(BaseModel):
    """Define o formato esperado para criar um usuário."""
    nome: str
    email: EmailStr
    idade: int

@app.post("/usuarios")
def criar_usuario(usuario: UsuarioCriacao):
    """Recebe os dados já validados pelo Pydantic e retorna uma confirmação."""
    return {
        "mensagem": f"Usuário {usuario.nome} criado com sucesso",
        "email": usuario.email,
    }
```

Se o corpo da requisição não seguir o formato de `UsuarioCriacao`, como um e-mail em formato inválido ou a idade enviada como texto, o FastAPI retorna automaticamente um erro 422 explicando qual campo está incorreto, sem precisar escrever essa validação manualmente.

### [Rotas assíncronas e por que isso importa](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#fad5bfdd7a0d828e810e815c69e5b8a2 "Rotas assíncronas e por que isso importa") Rotas assíncronas e por que isso importa

Nem todo endpoint precisa ser assíncrono, mas quando a API depende de operações de entrada e saída, como chamadas a um banco de dados ou a outro serviço externo, declarar a rota como `async` permite que o servidor atenda outras requisições enquanto aguarda essa resposta, em vez de ficar bloqueado.

```python

# arquivo: main.py
# Exemplo de rota assíncrona simulando uma consulta externa

import asyncio
from fastapi import FastAPI

app = FastAPI()

async def buscar_dados_externos():
    """Simula uma chamada a um serviço externo que leva um tempo para responder."""
    await asyncio.sleep(1)
    return {"status": "dados recebidos"}

@app.get("/dados")
async def obter_dados():
    """Rota assíncrona que aguarda o resultado sem bloquear o servidor."""
    resultado = await buscar_dados_externos()
    return resultado
```

Vale destacar que declarar uma rota como `async def` só traz ganho real se o código dentro dela também for assíncrono, usando bibliotecas compatíveis com `await`. Para entender melhor o funcionamento de corrotinas e do módulo `asyncio`, a documentação oficial do Python é a referência mais completa sobre o assunto.

### [Documentação automática (Swagger e OpenAPI)](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#f235bfdd7a0d8368b7f4815db6b5cbaf "Documentação automática (Swagger e OpenAPI)") Documentação automática (Swagger e OpenAPI)

Um dos diferenciais do FastAPI é gerar, a partir do próprio código, uma documentação interativa seguindo o padrão OpenAPI. Isso significa que qualquer pessoa do time, incluindo quem não escreveu o backend, consegue testar os endpoints diretamente pelo navegador, em `/docs`, sem precisar de ferramentas externas para simular requisições.

Essa documentação é montada automaticamente com base nos type hints e nos modelos Pydantic definidos no código, então mantê-la atualizada é consequência de manter o código bem tipado, e não um trabalho manual separado.

### [FastAPI vs Flask: quando escolher cada um](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#ae55bfdd7a0d82efb55a8113f7c24986 "FastAPI vs Flask: quando escolher cada um") FastAPI vs Flask: quando escolher cada um

É comum comparar FastAPI com Flask, já que os dois são frameworks leves e bastante usados no ecossistema Python.

O Flask tende a fazer mais sentido em projetos simples, onde não há necessidade de validação de dados complexa nem de operações assíncronas, e onde a flexibilidade de não impor uma estrutura é uma vantagem.

O FastAPI costuma se destacar quando a API vai crescer, quando existe integração com múltiplos serviços externos (bancos de dados, filas, outras APIs) que se beneficiam de chamadas assíncronas, ou quando a validação automática de dados e a documentação gerada sozinha economizam tempo real do time ao longo do projeto.

### [Boas práticas para organizar um projeto FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#7225bfdd7a0d8298b5c5012714a7dba6 "Boas práticas para organizar um projeto FastAPI") Boas práticas para organizar um projeto FastAPI

Conforme o projeto cresce além de um único arquivo `main.py`, algumas práticas ajudam a manter o código organizado:

- Separar rotas por domínio usando `APIRouter`, em vez de deixar todos os endpoints no mesmo arquivo.

- Isolar os modelos Pydantic de entrada e saída dos modelos usados para persistência no banco de dados.

- Usar o sistema de injeção de dependências do próprio FastAPI para lidar com autenticação, conexão com banco de dados e outras dependências compartilhadas entre rotas.

- Escrever testes automatizados usando o `TestClient`, que já vem integrado ao framework.

Essas práticas evitam que o projeto vire um único arquivo gigante conforme o número de endpoints aumenta, o que é um problema comum em quem está criando sua primeira API.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#a975bfdd7a0d8363905b8190da38bc73 "Próximos passos") Próximos passos

Criar o primeiro endpoint é só o começo. Entender como estruturar rotas assíncronas, integrar autenticação JWT, conectar a bancos de dados relacionais e NoSQL, e organizar um projeto FastAPI pronto para produção exige uma base sólida em Python e em conceitos de arquitetura de software. A [Formação Python da Rocketseat](https://www.rocketseat.com.br/formacao/python?utm_source=blog&utm_medium=organic&utm_campaign=artigo&utm_content=fastapi-python-como-criar-sua-primeira-api) cobre esse caminho completo, da introdução à linguagem até um módulo dedicado a FastAPI, passando por design de código, autenticação e segurança, e integração com bancos como MongoDB e Redis.

Chega um momento no aprendizado de Python em que surge a pergunta natural: e se essa lógica que eu escrevi precisasse ser acessada por um app mobile, por um frontend em React ou por outro serviço? É nesse momento que entra a necessidade de expor código Python como uma API, e é aí que o FastAPI se tornou uma das primeiras escolhas de quem está começando.

A dúvida comum é por onde começar. Existem várias formas de criar uma API em Python, e é fácil se perder entre tutoriais que misturam conceitos de frameworks diferentes ou que pulam etapas importantes, como validação de dados e documentação automática.

Vem comigo entender o FastAPI, como criar uma API funcional desde o primeiro endpoint até rotas assíncronas e validação de dados, e como organizar esse projeto de um jeito que já nasce próximo do que se usa em produção.

### [O que é o FastAPI e por que ele ganhou espaço](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#5d05bfdd7a0d83edbc80017eab463fec "O que é o FastAPI e por que ele ganhou espaço") O que é o FastAPI e por que ele ganhou espaço

FastAPI é um framework para construção de APIs em Python que se apoia em dois pilares: tipagem estática (via type hints do próprio Python) e suporte nativo a código assíncrono. Isso permite que ele valide dados automaticamente, gere documentação interativa sem esforço extra e tenha uma performance próxima de frameworks escritos em linguagens compiladas, quando usado com um servidor ASGI como o Uvicorn.

Diferente de frameworks mais antigos, o FastAPI foi desenhado depois que o ecossistema Python já tinha suporte maduro a `async`/`await`, então ele aproveita isso desde a base, em vez de adicionar suporte assíncrono como uma camada extra.

### [Criando sua primeira API com FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#16b5bfdd7a0d83f1aed98172351d4f27 "Criando sua primeira API com FastAPI") Criando sua primeira API com FastAPI

O primeiro passo é instalar o framework e um servidor ASGI para rodar a aplicação.

```bash

# Instala o FastAPI e o Uvicorn (servidor que executa a aplicação)
pip install fastapi uvicorn
```

Com as dependências instaladas, o próximo passo é criar o primeiro endpoint.

```python

# arquivo: main.py
# Aplicação mínima com um único endpoint

from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def ler_raiz():
    """Endpoint inicial, só para confirmar que a API está no ar."""
    return {"mensagem": "API rodando com FastAPI"}
```

Para rodar essa aplicação localmente:

```bash

# --reload reinicia o servidor automaticamente a cada alteração no código
uvicorn main:app --reload
```

A partir daí, a aplicação já responde em `http://127.0.0.1:8000` e a documentação interativa fica disponível automaticamente em `http://127.0.0.1:8000/docs`, gerada a partir do próprio código, sem necessidade de escrever nada a mais.

### [Validação de dados com Pydantic](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#03f5bfdd7a0d832c82a081f85fd1f589 "Validação de dados com Pydantic") Validação de dados com Pydantic

Um dos motivos do FastAPI ser tão usado é a integração com o [Pydantic](https://pydantic.dev/) para validar o formato dos dados recebidos e enviados pela API, evitando checagens manuais de tipo e formato.

```python

# arquivo: main.py
# Endpoint que recebe dados de um usuário e valida o formato automaticamente

from fastapi import FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()

class UsuarioCriacao(BaseModel):
    """Define o formato esperado para criar um usuário."""
    nome: str
    email: EmailStr
    idade: int

@app.post("/usuarios")
def criar_usuario(usuario: UsuarioCriacao):
    """Recebe os dados já validados pelo Pydantic e retorna uma confirmação."""
    return {
        "mensagem": f"Usuário {usuario.nome} criado com sucesso",
        "email": usuario.email,
    }
```

Se o corpo da requisição não seguir o formato de `UsuarioCriacao`, como um e-mail em formato inválido ou a idade enviada como texto, o FastAPI retorna automaticamente um erro 422 explicando qual campo está incorreto, sem precisar escrever essa validação manualmente.

### [Rotas assíncronas e por que isso importa](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#fad5bfdd7a0d828e810e815c69e5b8a2 "Rotas assíncronas e por que isso importa") Rotas assíncronas e por que isso importa

Nem todo endpoint precisa ser assíncrono, mas quando a API depende de operações de entrada e saída, como chamadas a um banco de dados ou a outro serviço externo, declarar a rota como `async` permite que o servidor atenda outras requisições enquanto aguarda essa resposta, em vez de ficar bloqueado.

```python

# arquivo: main.py
# Exemplo de rota assíncrona simulando uma consulta externa

import asyncio
from fastapi import FastAPI

app = FastAPI()

async def buscar_dados_externos():
    """Simula uma chamada a um serviço externo que leva um tempo para responder."""
    await asyncio.sleep(1)
    return {"status": "dados recebidos"}

@app.get("/dados")
async def obter_dados():
    """Rota assíncrona que aguarda o resultado sem bloquear o servidor."""
    resultado = await buscar_dados_externos()
    return resultado
```

Vale destacar que declarar uma rota como `async def` só traz ganho real se o código dentro dela também for assíncrono, usando bibliotecas compatíveis com `await`. Para entender melhor o funcionamento de corrotinas e do módulo `asyncio`, a documentação oficial do Python é a referência mais completa sobre o assunto.

### [Documentação automática (Swagger e OpenAPI)](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#f235bfdd7a0d8368b7f4815db6b5cbaf "Documentação automática (Swagger e OpenAPI)") Documentação automática (Swagger e OpenAPI)

Um dos diferenciais do FastAPI é gerar, a partir do próprio código, uma documentação interativa seguindo o padrão OpenAPI. Isso significa que qualquer pessoa do time, incluindo quem não escreveu o backend, consegue testar os endpoints diretamente pelo navegador, em `/docs`, sem precisar de ferramentas externas para simular requisições.

Essa documentação é montada automaticamente com base nos type hints e nos modelos Pydantic definidos no código, então mantê-la atualizada é consequência de manter o código bem tipado, e não um trabalho manual separado.

### [FastAPI vs Flask: quando escolher cada um](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#ae55bfdd7a0d82efb55a8113f7c24986 "FastAPI vs Flask: quando escolher cada um") FastAPI vs Flask: quando escolher cada um

É comum comparar FastAPI com Flask, já que os dois são frameworks leves e bastante usados no ecossistema Python.

O Flask tende a fazer mais sentido em projetos simples, onde não há necessidade de validação de dados complexa nem de operações assíncronas, e onde a flexibilidade de não impor uma estrutura é uma vantagem.

O FastAPI costuma se destacar quando a API vai crescer, quando existe integração com múltiplos serviços externos (bancos de dados, filas, outras APIs) que se beneficiam de chamadas assíncronas, ou quando a validação automática de dados e a documentação gerada sozinha economizam tempo real do time ao longo do projeto.

### [Boas práticas para organizar um projeto FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#7225bfdd7a0d8298b5c5012714a7dba6 "Boas práticas para organizar um projeto FastAPI") Boas práticas para organizar um projeto FastAPI

Conforme o projeto cresce além de um único arquivo `main.py`, algumas práticas ajudam a manter o código organizado:

- Separar rotas por domínio usando `APIRouter`, em vez de deixar todos os endpoints no mesmo arquivo.

- Isolar os modelos Pydantic de entrada e saída dos modelos usados para persistência no banco de dados.

- Usar o sistema de injeção de dependências do próprio FastAPI para lidar com autenticação, conexão com banco de dados e outras dependências compartilhadas entre rotas.

- Escrever testes automatizados usando o `TestClient`, que já vem integrado ao framework.

Essas práticas evitam que o projeto vire um único arquivo gigante conforme o número de endpoints aumenta, o que é um problema comum em quem está criando sua primeira API.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#a975bfdd7a0d8363905b8190da38bc73 "Próximos passos") Próximos passos

Criar o primeiro endpoint é só o começo. Entender como estruturar rotas assíncronas, integrar autenticação JWT, conectar a bancos de dados relacionais e NoSQL, e organizar um projeto FastAPI pronto para produção exige uma base sólida em Python e em conceitos de arquitetura de software. A [Formação Python da Rocketseat](https://www.rocketseat.com.br/formacao/python) cobre esse caminho completo, da introdução à linguagem até um módulo dedicado a FastAPI, passando por design de código, autenticação e segurança, e integração com bancos como MongoDB e Redis.

Chega um momento no aprendizado de Python em que surge a pergunta natural: e se essa lógica que eu escrevi precisasse ser acessada por um app mobile, por um frontend em React ou por outro serviço? É nesse momento que entra a necessidade de expor código Python como uma API, e é aí que o FastAPI se tornou uma das primeiras escolhas de quem está começando.

A dúvida comum é por onde começar. Existem várias formas de criar uma API em Python, e é fácil se perder entre tutoriais que misturam conceitos de frameworks diferentes ou que pulam etapas importantes, como validação de dados e documentação automática.

Vem comigo entender o FastAPI, como criar uma API funcional desde o primeiro endpoint até rotas assíncronas e validação de dados, e como organizar esse projeto de um jeito que já nasce próximo do que se usa em produção.

### [O que é o FastAPI e por que ele ganhou espaço](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#5d05bfdd7a0d83edbc80017eab463fec "O que é o FastAPI e por que ele ganhou espaço") O que é o FastAPI e por que ele ganhou espaço

FastAPI é um framework para construção de APIs em Python que se apoia em dois pilares: tipagem estática (via type hints do próprio Python) e suporte nativo a código assíncrono. Isso permite que ele valide dados automaticamente, gere documentação interativa sem esforço extra e tenha uma performance próxima de frameworks escritos em linguagens compiladas, quando usado com um servidor ASGI como o Uvicorn.

Diferente de frameworks mais antigos, o FastAPI foi desenhado depois que o ecossistema Python já tinha suporte maduro a `async`/`await`, então ele aproveita isso desde a base, em vez de adicionar suporte assíncrono como uma camada extra.

### [Criando sua primeira API com FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#16b5bfdd7a0d83f1aed98172351d4f27 "Criando sua primeira API com FastAPI") Criando sua primeira API com FastAPI

O primeiro passo é instalar o framework e um servidor ASGI para rodar a aplicação.

```bash

# Instala o FastAPI e o Uvicorn (servidor que executa a aplicação)
pip install fastapi uvicorn
```

Com as dependências instaladas, o próximo passo é criar o primeiro endpoint.

```python

# arquivo: main.py
# Aplicação mínima com um único endpoint

from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def ler_raiz():
    """Endpoint inicial, só para confirmar que a API está no ar."""
    return {"mensagem": "API rodando com FastAPI"}
```

Para rodar essa aplicação localmente:

```bash

# --reload reinicia o servidor automaticamente a cada alteração no código
uvicorn main:app --reload
```

A partir daí, a aplicação já responde em `http://127.0.0.1:8000` e a documentação interativa fica disponível automaticamente em `http://127.0.0.1:8000/docs`, gerada a partir do próprio código, sem necessidade de escrever nada a mais.

### [Validação de dados com Pydantic](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#03f5bfdd7a0d832c82a081f85fd1f589 "Validação de dados com Pydantic") Validação de dados com Pydantic

Um dos motivos do FastAPI ser tão usado é a integração com o [Pydantic](https://pydantic.dev/) para validar o formato dos dados recebidos e enviados pela API, evitando checagens manuais de tipo e formato.

```python

# arquivo: main.py
# Endpoint que recebe dados de um usuário e valida o formato automaticamente

from fastapi import FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()

class UsuarioCriacao(BaseModel):
    """Define o formato esperado para criar um usuário."""
    nome: str
    email: EmailStr
    idade: int

@app.post("/usuarios")
def criar_usuario(usuario: UsuarioCriacao):
    """Recebe os dados já validados pelo Pydantic e retorna uma confirmação."""
    return {
        "mensagem": f"Usuário {usuario.nome} criado com sucesso",
        "email": usuario.email,
    }
```

Se o corpo da requisição não seguir o formato de `UsuarioCriacao`, como um e-mail em formato inválido ou a idade enviada como texto, o FastAPI retorna automaticamente um erro 422 explicando qual campo está incorreto, sem precisar escrever essa validação manualmente.

### [Rotas assíncronas e por que isso importa](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#fad5bfdd7a0d828e810e815c69e5b8a2 "Rotas assíncronas e por que isso importa") Rotas assíncronas e por que isso importa

Nem todo endpoint precisa ser assíncrono, mas quando a API depende de operações de entrada e saída, como chamadas a um banco de dados ou a outro serviço externo, declarar a rota como `async` permite que o servidor atenda outras requisições enquanto aguarda essa resposta, em vez de ficar bloqueado.

```python

# arquivo: main.py
# Exemplo de rota assíncrona simulando uma consulta externa

import asyncio
from fastapi import FastAPI

app = FastAPI()

async def buscar_dados_externos():
    """Simula uma chamada a um serviço externo que leva um tempo para responder."""
    await asyncio.sleep(1)
    return {"status": "dados recebidos"}

@app.get("/dados")
async def obter_dados():
    """Rota assíncrona que aguarda o resultado sem bloquear o servidor."""
    resultado = await buscar_dados_externos()
    return resultado
```

Vale destacar que declarar uma rota como `async def` só traz ganho real se o código dentro dela também for assíncrono, usando bibliotecas compatíveis com `await`. Para entender melhor o funcionamento de corrotinas e do módulo `asyncio`, a documentação oficial do Python é a referência mais completa sobre o assunto.

### [Documentação automática (Swagger e OpenAPI)](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#f235bfdd7a0d8368b7f4815db6b5cbaf "Documentação automática (Swagger e OpenAPI)") Documentação automática (Swagger e OpenAPI)

Um dos diferenciais do FastAPI é gerar, a partir do próprio código, uma documentação interativa seguindo o padrão OpenAPI. Isso significa que qualquer pessoa do time, incluindo quem não escreveu o backend, consegue testar os endpoints diretamente pelo navegador, em `/docs`, sem precisar de ferramentas externas para simular requisições.

Essa documentação é montada automaticamente com base nos type hints e nos modelos Pydantic definidos no código, então mantê-la atualizada é consequência de manter o código bem tipado, e não um trabalho manual separado.

### [FastAPI vs Flask: quando escolher cada um](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#ae55bfdd7a0d82efb55a8113f7c24986 "FastAPI vs Flask: quando escolher cada um") FastAPI vs Flask: quando escolher cada um

É comum comparar FastAPI com Flask, já que os dois são frameworks leves e bastante usados no ecossistema Python.

O Flask tende a fazer mais sentido em projetos simples, onde não há necessidade de validação de dados complexa nem de operações assíncronas, e onde a flexibilidade de não impor uma estrutura é uma vantagem.

O FastAPI costuma se destacar quando a API vai crescer, quando existe integração com múltiplos serviços externos (bancos de dados, filas, outras APIs) que se beneficiam de chamadas assíncronas, ou quando a validação automática de dados e a documentação gerada sozinha economizam tempo real do time ao longo do projeto.

### [Boas práticas para organizar um projeto FastAPI](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#7225bfdd7a0d8298b5c5012714a7dba6 "Boas práticas para organizar um projeto FastAPI") Boas práticas para organizar um projeto FastAPI

Conforme o projeto cresce além de um único arquivo `main.py`, algumas práticas ajudam a manter o código organizado:

- Separar rotas por domínio usando `APIRouter`, em vez de deixar todos os endpoints no mesmo arquivo.

- Isolar os modelos Pydantic de entrada e saída dos modelos usados para persistência no banco de dados.

- Usar o sistema de injeção de dependências do próprio FastAPI para lidar com autenticação, conexão com banco de dados e outras dependências compartilhadas entre rotas.

- Escrever testes automatizados usando o `TestClient`, que já vem integrado ao framework.

Essas práticas evitam que o projeto vire um único arquivo gigante conforme o número de endpoints aumenta, o que é um problema comum em quem está criando sua primeira API.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api\#a975bfdd7a0d8363905b8190da38bc73 "Próximos passos") Próximos passos

Criar o primeiro endpoint é só o começo. Entender como estruturar rotas assíncronas, integrar autenticação JWT, conectar a bancos de dados relacionais e NoSQL, e organizar um projeto FastAPI pronto para produção exige uma base sólida em Python e em conceitos de arquitetura de software. A [Formação Python da Rocketseat](https://www.rocketseat.com.br/formacao/python) cobre esse caminho completo, da introdução à linguagem até um módulo dedicado a FastAPI, passando por design de código, autenticação e segurança, e integração com bancos como MongoDB e Redis.

Conheça o Rocketseat Para Empresas

Oferecemos soluções personalizadas para empresas de todos os portes.

[Saiba mais](https://rocketseat.com.br/para-empresas?utm_source=blog&utm_medium=organic&utm_term=para-empresas&utm_content=banner-simplified)

![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)

Rocketseat

Ecossistema de educação contínua referência em programação e Inteligência Artificial.

[Rocketseat](https://www.rocketseat.com.br/)

![Imagem contendo uma carta e um símbolo de check](https://www.rocketseat.com.br/blog/_next/static/media/mail-check.2f511698.svg)

Newsletter **Receba conteúdos inéditos e novidades gratuitamente**

Assinar agora

Autorizo o envio de comunicações por e-mail ou qualquer outro meio e concordo com os [Termos](https://www.rocketseat.com.br/terms) e [Políticas de privacidade.](https://www.rocketseat.com.br/privacy)

[OFERTA](https://www.rocketseat.com.br/blog/artigos/post/fastapi-python-como-criar-sua-primeira-api# "Ver oferta do evento")