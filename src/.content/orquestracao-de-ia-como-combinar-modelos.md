[Inteligência Artificial](https://www.rocketseat.com.br/blog/artigos/categoria/inteligencia-artificial) [orquestração de IA](https://www.rocketseat.com.br/blog/artigos/categoria/orquestracao-de-ia) [MLOps](https://www.rocketseat.com.br/blog/artigos/categoria/mlops)

# Orquestração de IA: o que é e como aplicar

![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)

Rocketseat

5 min de leitura

![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/5939216d-a17d-46cf-9f17-cabe88a56693/orquestraca-a-de-ia.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB466QZCQDYKD%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T173522Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIFAjcu%2BLHBRnWlrZtQeG12k09wxqHOFtikWVXBlBwF2DAiA2Qobj1Uy04lyJ7YJhkxREjAcDwRYYy7rYSnV352y5dyr%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMRxrm1CaudONgUORxKtwDtLzizwoX5hvFCyK1sBFKYujN4Qn8jSuJbk0Qylsf7Dbnun6e9lO%2B7B5zKESP4tsQwpgSblRxt4tqw29KdoIQkUdjIwvWDWEQisbDsOawgxgP6OV%2B72GBRLXyBACXqjPUG27Mmck8nxLW6E8qMWYgHuSjXnV6IMW9qZsUS%2FDP4HHlHBcRkqBHHjzL57rdSLU30isqoO8WYHxri6y2QTxyAkKbI1OQ4Mw4XUaw%2FqLif8v4v%2BR9hlYYfdWNvM3g4NgCNqFvtgSSstgrU6w4ch%2FUhor7Z851Ds9rindfN5nsD6tQ7UQNeawapNMfNP1p1duQdV63SGzrAke42n3DXtmxNtk0ppMc3oWI7ALnEvzxjnkKV%2BOB1xFD2q0oVA5wydkJdwnpGwrLO%2F3nn4%2BiuPEF%2Bf4JlHNGuRrz0eYVDA%2FLRLK9sEyOhx2yEKWTEMMCs1FJy6QBe70vNPAyEcX8M49idYX6ZRIOejTo7mIMSNEkmDB4Ak83LAOarkMse6BfaEqhOg%2BCuxV1K7qzOjpSXjyO9Uwdt4Scfz0S6kWN%2BdAFba%2BZ5OJmjVPqaGSB5xU%2BSeG6F3kgmK5OKYL6ecf5X3acbXyORX%2BL6nIOFABNBu2V%2BQVcobqp90ptUUKLnSkwpeC72AY6pgEal50gzru0LSpJUoXn4TkuDvmKSwjt2kgJhmg8oIm79KWE%2FsbRZX8KZRglf16d97Q2QNaCyoiRtfRiwhWFWt0%2Fjsahvs3iMIupCG6mBLIbi%2FcpQW09ceOF3RUUJAm%2FQgWw%2B6Lpq2sIHxlcDokh2ygBzwd3Bu133zFQorPEolGLIQKZqPs3WMbAE9%2FIZeu0KIJprlqlvQY2kx1hiwqWdmuH%2Bu1yunEf&X-Amz-Signature=313f5af422ed1d532b9820caea10d5ac8b20281733d8ab9bea5ff5ce502b158a&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Forquestracao-de-ia-como-combinar-modelos&w=3840&q=75)

1Próximo

O que significa orquestração de IA

Conheça o Rocketseat Para Empresas

Oferecemos soluções personalizadas para empresas de todos os portes.

[Saiba mais](https://rocketseat.com.br/para-empresas?utm_source=blog&utm_medium=organic&utm_term=para-empresas&utm_content=banner-simplified)

Todo projeto de machine learning chega a um ponto parecido: o primeiro modelo já está treinado, os resultados são razoáveis, mas não são bons o suficiente para colocar em produção. A tentação nesse momento é trocar de algoritmo, tentar mais uma feature nova ou ajustar hiperparâmetros na esperança de ganhar alguns pontos de acurácia.

Só que, na prática, um dos jeitos mais eficientes de melhorar resultados não é trocar de modelo, é orquestrar vários modelos ao mesmo tempo. É essa ideia que está por trás de técnicas como Random Forest, CatBoost e LightGBM, que os cientistas de dados mais experientes escolhem não porque são "modelos únicos" mais espertos, mas porque orquestram várias decisões menores em uma decisão final mais confiável.

Então, bora!

### [O que significa orquestração de IA](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#1835bfdd7a0d8334a967013b0a5d6fc6 "O que significa orquestração de IA") O que significa orquestração de IA

Orquestração de IA é o processo de coordenar múltiplas peças, seja modelos, etapas de processamento ou serviços, para que trabalhem juntas e produzam um resultado melhor ou mais confiável do que qualquer peça isolada conseguiria sozinha.

Isso acontece em dois níveis que costumam ser confundidos:

O primeiro é a orquestração no nível do modelo, quando várias previsões de modelos diferentes são combinadas em uma única resposta final. É o que acontece em técnicas de ensemble learning.

O segundo é a orquestração no nível do pipeline, quando várias etapas (preparação de dados, treino, validação, deploy) são encadeadas de forma automática e reprodutível. É aqui que entram conceitos de [MLOps](https://www.rocketseat.com.br/artigos/post/mlops-o-que-e-como-aplicar?utm_source=blog&utm_medium=organic&utm_campaign=artigo&utm_content=orquestracao-de-ia-como-combinar-modelos).

### [Orquestração de modelos: ensemble learning](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#8465bfdd7a0d82ebba5881ebba053730 "Orquestração de modelos: ensemble learning") Orquestração de modelos: ensemble learning

Ensemble learning é a prática de combinar vários modelos para gerar uma previsão final mais robusta do que a de um modelo isolado. Existem três abordagens principais.

#### [Bagging](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#04a5bfdd7a0d82b5b5ea818105001063 "Bagging") Bagging

Treina vários modelos parecidos em subconjuntos diferentes dos dados e combina as previsões, geralmente por votação ou média. O Random Forest é o exemplo mais conhecido: várias árvores de decisão são treinadas em amostras diferentes do conjunto de dados, e a previsão final é a mais votada entre elas.

#### [Boosting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#ab15bfdd7a0d8338ac5d013d64887e41 "Boosting") Boosting

Treina modelos em sequência, onde cada novo modelo tenta corrigir os erros do modelo anterior. CatBoost e LightGBM seguem essa lógica, e costumam performar bem em dados tabulares, sendo escolhas comuns em problemas de previsão de risco, churn e classificação em geral.

#### [Stacking e voting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#32e5bfdd7a0d837692c081dcbd0841ca "Stacking e voting") Stacking e voting

Em vez de usar variações do mesmo tipo de modelo, o stacking combina modelos de naturezas diferentes (por exemplo, uma árvore de decisão, uma regressão logística e um SVM) e usa um modelo final para aprender a melhor forma de combinar as previsões deles.

```python

# Exemplo de orquestração de modelos usando VotingClassifier
# Combina três modelos diferentes e usa a previsão mais votada entre eles

from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC

# cada modelo aprende o problema de um jeito diferente
modelo_1 = LogisticRegression()
modelo_2 = DecisionTreeClassifier()
modelo_3 = SVC(probability=True)

# o VotingClassifier orquestra os três, combinando as previsões
orquestrador = VotingClassifier(
    estimators=[\
        ("regressao_logistica", modelo_1),\
        ("arvore_decisao", modelo_2),\
        ("svm", modelo_3),\
    ],
    voting="soft",  # usa a probabilidade média entre os modelos, não só o voto majoritário
)

orquestrador.fit(X_treino, y_treino)
previsoes = orquestrador.predict(X_teste)
```

Para entender as diferenças entre `voting="hard"` e `voting="soft"`, assim como outras opções de configuração, vale consultar a documentação oficial do scikit-learn sobre métodos de ensemble.

### [Orquestração de pipelines: da preparação ao deploy](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#4795bfdd7a0d82d4a685813abc0011aa "Orquestração de pipelines: da preparação ao deploy") Orquestração de pipelines: da preparação ao deploy

O segundo nível de orquestração acontece na jornada completa dos dados, desde a limpeza inicial até o modelo pronto para receber requisições em produção. Encadear essas etapas manualmente, copiando e colando código entre notebooks, é uma das maiores fontes de erro em projetos de machine learning, porque fica fácil aplicar uma transformação nos dados de treino e esquecer de aplicar a mesma transformação nos dados de teste ou de produção.

```python

# Exemplo de orquestração de pipeline com scikit-learn
# Encadeia normalização dos dados e treino do modelo em um único fluxo

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

# o Pipeline garante que toda transformação aplicada no treino
# também seja aplicada automaticamente na hora da previsão
pipeline = Pipeline([\
    ("normalizacao", StandardScaler()),\
    ("modelo", RandomForestClassifier(n_estimators=100, random_state=42)),\
])

pipeline.fit(X_treino, y_treino)
previsoes = pipeline.predict(X_teste)
```

Esse tipo de encadeamento evita um erro clássico, que é normalizar os dados de treino e de teste separadamente, o que pode vazar informação do conjunto de teste para o treino sem o time perceber.

### [Quando orquestração vira MLOps](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#dfc5bfdd7a0d82adb1dd81bf1f3c3648 "Quando orquestração vira MLOps") Quando orquestração vira MLOps

Enquanto ensemble learning orquestra modelos e o Pipeline do scikit-learn orquestra etapas dentro de um script, existe um nível acima que orquestra o ciclo de vida inteiro do modelo em produção: retraining automático quando novos dados chegam, monitoramento de queda de performance (data drift), versionamento de modelos e rollback caso uma nova versão performe pior que a anterior.

Esse é o território do MLOps, e normalmente envolve ferramentas de orquestração de workflows além do próprio código Python, mas a base para entender essas ferramentas é a mesma: saber por que e quando combinar modelos, e como estruturar um pipeline de forma que cada etapa seja reprodutível.

### [Erros comuns ao orquestrar múltiplos modelos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#92b5bfdd7a0d83d3b05b013260c094a6 "Erros comuns ao orquestrar múltiplos modelos") Erros comuns ao orquestrar múltiplos modelos

Alguns erros aparecem com frequência em quem está começando a trabalhar com ensemble e pipelines:

- Combinar modelos parecidos demais, o que reduz o ganho do ensemble, já que a ideia é somar pontos de vista diferentes sobre o problema.

- Não validar o pipeline completo com validação cruzada, testando só o modelo final isoladamente.

- Ignorar o custo computacional de rodar vários modelos em produção, especialmente quando a latência da resposta importa para o usuário final.

- Orquestrar modelos sem entender profundamente como cada um funciona sozinho, o que dificulta debugar quando o resultado combinado sai pior do que o esperado.

Esse último ponto é o motivo pelo qual entender bem cada técnica isoladamente, Bagging, Boosting, Stacking, antes de combiná-las, faz tanta diferença na prática.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#72a5bfdd7a0d8255b4c081586994ba45 "Próximos passos") Próximos passos

Orquestrar modelos de forma eficiente exige entender profundamente como cada técnica funciona por trás dos panos, desde os fundamentos de aprendizado de máquina até a aplicação prática de Random Forest, CatBoost e LightGBM em problemas reais de negócio. A [Formação Machine Learning em IA da Rocketseat](https://www.rocketseat.com.br/formacao/machine-learning-em-ia?utm_source=blog&utm_medium=organic&utm_campaign=artigo&utm_content=orquestracao-de-ia-como-combinar-modelos) percorre esse caminho completo, dos fundamentos estatísticos até os métodos de ensemble que sustentam boa parte da orquestração de modelos usada em produção hoje.

Todo projeto de machine learning chega a um ponto parecido: o primeiro modelo já está treinado, os resultados são razoáveis, mas não são bons o suficiente para colocar em produção. A tentação nesse momento é trocar de algoritmo, tentar mais uma feature nova ou ajustar hiperparâmetros na esperança de ganhar alguns pontos de acurácia.

Só que, na prática, um dos jeitos mais eficientes de melhorar resultados não é trocar de modelo, é orquestrar vários modelos ao mesmo tempo. É essa ideia que está por trás de técnicas como Random Forest, CatBoost e LightGBM, que os cientistas de dados mais experientes escolhem não porque são "modelos únicos" mais espertos, mas porque orquestram várias decisões menores em uma decisão final mais confiável.

Então, bora!

### [O que significa orquestração de IA](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#1835bfdd7a0d8334a967013b0a5d6fc6 "O que significa orquestração de IA") O que significa orquestração de IA

Orquestração de IA é o processo de coordenar múltiplas peças, seja modelos, etapas de processamento ou serviços, para que trabalhem juntas e produzam um resultado melhor ou mais confiável do que qualquer peça isolada conseguiria sozinha.

Isso acontece em dois níveis que costumam ser confundidos:

O primeiro é a orquestração no nível do modelo, quando várias previsões de modelos diferentes são combinadas em uma única resposta final. É o que acontece em técnicas de ensemble learning.

O segundo é a orquestração no nível do pipeline, quando várias etapas (preparação de dados, treino, validação, deploy) são encadeadas de forma automática e reprodutível. É aqui que entram conceitos de [MLOps](https://www.rocketseat.com.br/blog/artigos/post/mlops-o-que-e-como-aplicar).

### [Orquestração de modelos: ensemble learning](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#8465bfdd7a0d82ebba5881ebba053730 "Orquestração de modelos: ensemble learning") Orquestração de modelos: ensemble learning

Ensemble learning é a prática de combinar vários modelos para gerar uma previsão final mais robusta do que a de um modelo isolado. Existem três abordagens principais.

#### [Bagging](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#04a5bfdd7a0d82b5b5ea818105001063 "Bagging") Bagging

Treina vários modelos parecidos em subconjuntos diferentes dos dados e combina as previsões, geralmente por votação ou média. O Random Forest é o exemplo mais conhecido: várias árvores de decisão são treinadas em amostras diferentes do conjunto de dados, e a previsão final é a mais votada entre elas.

#### [Boosting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#ab15bfdd7a0d8338ac5d013d64887e41 "Boosting") Boosting

Treina modelos em sequência, onde cada novo modelo tenta corrigir os erros do modelo anterior. CatBoost e LightGBM seguem essa lógica, e costumam performar bem em dados tabulares, sendo escolhas comuns em problemas de previsão de risco, churn e classificação em geral.

#### [Stacking e voting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#32e5bfdd7a0d837692c081dcbd0841ca "Stacking e voting") Stacking e voting

Em vez de usar variações do mesmo tipo de modelo, o stacking combina modelos de naturezas diferentes (por exemplo, uma árvore de decisão, uma regressão logística e um SVM) e usa um modelo final para aprender a melhor forma de combinar as previsões deles.

```python

# Exemplo de orquestração de modelos usando VotingClassifier
# Combina três modelos diferentes e usa a previsão mais votada entre eles

from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC

# cada modelo aprende o problema de um jeito diferente
modelo_1 = LogisticRegression()
modelo_2 = DecisionTreeClassifier()
modelo_3 = SVC(probability=True)

# o VotingClassifier orquestra os três, combinando as previsões
orquestrador = VotingClassifier(
    estimators=[\
        ("regressao_logistica", modelo_1),\
        ("arvore_decisao", modelo_2),\
        ("svm", modelo_3),\
    ],
    voting="soft",  # usa a probabilidade média entre os modelos, não só o voto majoritário
)

orquestrador.fit(X_treino, y_treino)
previsoes = orquestrador.predict(X_teste)
```

Para entender as diferenças entre `voting="hard"` e `voting="soft"`, assim como outras opções de configuração, vale consultar a documentação oficial do scikit-learn sobre métodos de ensemble.

### [Orquestração de pipelines: da preparação ao deploy](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#4795bfdd7a0d82d4a685813abc0011aa "Orquestração de pipelines: da preparação ao deploy") Orquestração de pipelines: da preparação ao deploy

O segundo nível de orquestração acontece na jornada completa dos dados, desde a limpeza inicial até o modelo pronto para receber requisições em produção. Encadear essas etapas manualmente, copiando e colando código entre notebooks, é uma das maiores fontes de erro em projetos de machine learning, porque fica fácil aplicar uma transformação nos dados de treino e esquecer de aplicar a mesma transformação nos dados de teste ou de produção.

```python

# Exemplo de orquestração de pipeline com scikit-learn
# Encadeia normalização dos dados e treino do modelo em um único fluxo

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

# o Pipeline garante que toda transformação aplicada no treino
# também seja aplicada automaticamente na hora da previsão
pipeline = Pipeline([\
    ("normalizacao", StandardScaler()),\
    ("modelo", RandomForestClassifier(n_estimators=100, random_state=42)),\
])

pipeline.fit(X_treino, y_treino)
previsoes = pipeline.predict(X_teste)
```

Esse tipo de encadeamento evita um erro clássico, que é normalizar os dados de treino e de teste separadamente, o que pode vazar informação do conjunto de teste para o treino sem o time perceber.

### [Quando orquestração vira MLOps](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#dfc5bfdd7a0d82adb1dd81bf1f3c3648 "Quando orquestração vira MLOps") Quando orquestração vira MLOps

Enquanto ensemble learning orquestra modelos e o Pipeline do scikit-learn orquestra etapas dentro de um script, existe um nível acima que orquestra o ciclo de vida inteiro do modelo em produção: retraining automático quando novos dados chegam, monitoramento de queda de performance (data drift), versionamento de modelos e rollback caso uma nova versão performe pior que a anterior.

Esse é o território do MLOps, e normalmente envolve ferramentas de orquestração de workflows além do próprio código Python, mas a base para entender essas ferramentas é a mesma: saber por que e quando combinar modelos, e como estruturar um pipeline de forma que cada etapa seja reprodutível.

### [Erros comuns ao orquestrar múltiplos modelos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#92b5bfdd7a0d83d3b05b013260c094a6 "Erros comuns ao orquestrar múltiplos modelos") Erros comuns ao orquestrar múltiplos modelos

Alguns erros aparecem com frequência em quem está começando a trabalhar com ensemble e pipelines:

- Combinar modelos parecidos demais, o que reduz o ganho do ensemble, já que a ideia é somar pontos de vista diferentes sobre o problema.

- Não validar o pipeline completo com validação cruzada, testando só o modelo final isoladamente.

- Ignorar o custo computacional de rodar vários modelos em produção, especialmente quando a latência da resposta importa para o usuário final.

- Orquestrar modelos sem entender profundamente como cada um funciona sozinho, o que dificulta debugar quando o resultado combinado sai pior do que o esperado.

Esse último ponto é o motivo pelo qual entender bem cada técnica isoladamente, Bagging, Boosting, Stacking, antes de combiná-las, faz tanta diferença na prática.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#72a5bfdd7a0d8255b4c081586994ba45 "Próximos passos") Próximos passos

Orquestrar modelos de forma eficiente exige entender profundamente como cada técnica funciona por trás dos panos, desde os fundamentos de aprendizado de máquina até a aplicação prática de Random Forest, CatBoost e LightGBM em problemas reais de negócio. A [Formação Machine Learning em IA da Rocketseat](https://www.rocketseat.com.br/formacao/machine-learning-em-ia) percorre esse caminho completo, dos fundamentos estatísticos até os métodos de ensemble que sustentam boa parte da orquestração de modelos usada em produção hoje.

Todo projeto de machine learning chega a um ponto parecido: o primeiro modelo já está treinado, os resultados são razoáveis, mas não são bons o suficiente para colocar em produção. A tentação nesse momento é trocar de algoritmo, tentar mais uma feature nova ou ajustar hiperparâmetros na esperança de ganhar alguns pontos de acurácia.

Só que, na prática, um dos jeitos mais eficientes de melhorar resultados não é trocar de modelo, é orquestrar vários modelos ao mesmo tempo. É essa ideia que está por trás de técnicas como Random Forest, CatBoost e LightGBM, que os cientistas de dados mais experientes escolhem não porque são "modelos únicos" mais espertos, mas porque orquestram várias decisões menores em uma decisão final mais confiável.

Então, bora!

### [O que significa orquestração de IA](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#1835bfdd7a0d8334a967013b0a5d6fc6 "O que significa orquestração de IA") O que significa orquestração de IA

Orquestração de IA é o processo de coordenar múltiplas peças, seja modelos, etapas de processamento ou serviços, para que trabalhem juntas e produzam um resultado melhor ou mais confiável do que qualquer peça isolada conseguiria sozinha.

Isso acontece em dois níveis que costumam ser confundidos:

O primeiro é a orquestração no nível do modelo, quando várias previsões de modelos diferentes são combinadas em uma única resposta final. É o que acontece em técnicas de ensemble learning.

O segundo é a orquestração no nível do pipeline, quando várias etapas (preparação de dados, treino, validação, deploy) são encadeadas de forma automática e reprodutível. É aqui que entram conceitos de [MLOps](https://www.rocketseat.com.br/blog/artigos/post/mlops-o-que-e-como-aplicar).

### [Orquestração de modelos: ensemble learning](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#8465bfdd7a0d82ebba5881ebba053730 "Orquestração de modelos: ensemble learning") Orquestração de modelos: ensemble learning

Ensemble learning é a prática de combinar vários modelos para gerar uma previsão final mais robusta do que a de um modelo isolado. Existem três abordagens principais.

#### [Bagging](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#04a5bfdd7a0d82b5b5ea818105001063 "Bagging") Bagging

Treina vários modelos parecidos em subconjuntos diferentes dos dados e combina as previsões, geralmente por votação ou média. O Random Forest é o exemplo mais conhecido: várias árvores de decisão são treinadas em amostras diferentes do conjunto de dados, e a previsão final é a mais votada entre elas.

#### [Boosting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#ab15bfdd7a0d8338ac5d013d64887e41 "Boosting") Boosting

Treina modelos em sequência, onde cada novo modelo tenta corrigir os erros do modelo anterior. CatBoost e LightGBM seguem essa lógica, e costumam performar bem em dados tabulares, sendo escolhas comuns em problemas de previsão de risco, churn e classificação em geral.

#### [Stacking e voting](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#32e5bfdd7a0d837692c081dcbd0841ca "Stacking e voting") Stacking e voting

Em vez de usar variações do mesmo tipo de modelo, o stacking combina modelos de naturezas diferentes (por exemplo, uma árvore de decisão, uma regressão logística e um SVM) e usa um modelo final para aprender a melhor forma de combinar as previsões deles.

```python

# Exemplo de orquestração de modelos usando VotingClassifier
# Combina três modelos diferentes e usa a previsão mais votada entre eles

from sklearn.ensemble import VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC

# cada modelo aprende o problema de um jeito diferente
modelo_1 = LogisticRegression()
modelo_2 = DecisionTreeClassifier()
modelo_3 = SVC(probability=True)

# o VotingClassifier orquestra os três, combinando as previsões
orquestrador = VotingClassifier(
    estimators=[\
        ("regressao_logistica", modelo_1),\
        ("arvore_decisao", modelo_2),\
        ("svm", modelo_3),\
    ],
    voting="soft",  # usa a probabilidade média entre os modelos, não só o voto majoritário
)

orquestrador.fit(X_treino, y_treino)
previsoes = orquestrador.predict(X_teste)
```

Para entender as diferenças entre `voting="hard"` e `voting="soft"`, assim como outras opções de configuração, vale consultar a documentação oficial do scikit-learn sobre métodos de ensemble.

### [Orquestração de pipelines: da preparação ao deploy](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#4795bfdd7a0d82d4a685813abc0011aa "Orquestração de pipelines: da preparação ao deploy") Orquestração de pipelines: da preparação ao deploy

O segundo nível de orquestração acontece na jornada completa dos dados, desde a limpeza inicial até o modelo pronto para receber requisições em produção. Encadear essas etapas manualmente, copiando e colando código entre notebooks, é uma das maiores fontes de erro em projetos de machine learning, porque fica fácil aplicar uma transformação nos dados de treino e esquecer de aplicar a mesma transformação nos dados de teste ou de produção.

```python

# Exemplo de orquestração de pipeline com scikit-learn
# Encadeia normalização dos dados e treino do modelo em um único fluxo

from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier

# o Pipeline garante que toda transformação aplicada no treino
# também seja aplicada automaticamente na hora da previsão
pipeline = Pipeline([\
    ("normalizacao", StandardScaler()),\
    ("modelo", RandomForestClassifier(n_estimators=100, random_state=42)),\
])

pipeline.fit(X_treino, y_treino)
previsoes = pipeline.predict(X_teste)
```

Esse tipo de encadeamento evita um erro clássico, que é normalizar os dados de treino e de teste separadamente, o que pode vazar informação do conjunto de teste para o treino sem o time perceber.

### [Quando orquestração vira MLOps](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#dfc5bfdd7a0d82adb1dd81bf1f3c3648 "Quando orquestração vira MLOps") Quando orquestração vira MLOps

Enquanto ensemble learning orquestra modelos e o Pipeline do scikit-learn orquestra etapas dentro de um script, existe um nível acima que orquestra o ciclo de vida inteiro do modelo em produção: retraining automático quando novos dados chegam, monitoramento de queda de performance (data drift), versionamento de modelos e rollback caso uma nova versão performe pior que a anterior.

Esse é o território do MLOps, e normalmente envolve ferramentas de orquestração de workflows além do próprio código Python, mas a base para entender essas ferramentas é a mesma: saber por que e quando combinar modelos, e como estruturar um pipeline de forma que cada etapa seja reprodutível.

### [Erros comuns ao orquestrar múltiplos modelos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#92b5bfdd7a0d83d3b05b013260c094a6 "Erros comuns ao orquestrar múltiplos modelos") Erros comuns ao orquestrar múltiplos modelos

Alguns erros aparecem com frequência em quem está começando a trabalhar com ensemble e pipelines:

- Combinar modelos parecidos demais, o que reduz o ganho do ensemble, já que a ideia é somar pontos de vista diferentes sobre o problema.

- Não validar o pipeline completo com validação cruzada, testando só o modelo final isoladamente.

- Ignorar o custo computacional de rodar vários modelos em produção, especialmente quando a latência da resposta importa para o usuário final.

- Orquestrar modelos sem entender profundamente como cada um funciona sozinho, o que dificulta debugar quando o resultado combinado sai pior do que o esperado.

Esse último ponto é o motivo pelo qual entender bem cada técnica isoladamente, Bagging, Boosting, Stacking, antes de combiná-las, faz tanta diferença na prática.

### [Próximos passos](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos\#72a5bfdd7a0d8255b4c081586994ba45 "Próximos passos") Próximos passos

Orquestrar modelos de forma eficiente exige entender profundamente como cada técnica funciona por trás dos panos, desde os fundamentos de aprendizado de máquina até a aplicação prática de Random Forest, CatBoost e LightGBM em problemas reais de negócio. A [Formação Machine Learning em IA da Rocketseat](https://www.rocketseat.com.br/formacao/machine-learning-em-ia) percorre esse caminho completo, dos fundamentos estatísticos até os métodos de ensemble que sustentam boa parte da orquestração de modelos usada em produção hoje.

Conheça o Rocketseat Para Empresas

Oferecemos soluções personalizadas para empresas de todos os portes.

[Saiba mais](https://rocketseat.com.br/para-empresas?utm_source=blog&utm_medium=organic&utm_term=para-empresas&utm_content=banner-simplified)

![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)

Rocketseat

Ecossistema de educação contínua referência em programação e Inteligência Artificial.

[Rocketseat](https://www.rocketseat.com.br/)

Artigos\_

## Explore conteúdos relacionados

Descubra mais artigos que complementam seu aprendizado e expandem seu conhecimento.

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/a9560b1d-66da-42d4-ba9f-5286eb498615/MLOps.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=7f3de6b75769c57a454cc11f125054af6c7983f271f0c7a86a2a95b83bcb4031&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fmlops-o-que-e-como-aplicar&w=750&q=75)\\
\\
Python\\
\\
**MLOps: o que é e como aplicar na prática** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/mlops-o-que-e-como-aplicar?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/21c88991-76bd-4acf-90de-395c31bd52fe/como-usar-ia-branding-autenticidade.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=425ea2f13f2bef0afbb39c320ab789162f0904e67be3ee3732db5565d26999fe&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fcomo-usar-ia-branding-autenticidade&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Como usar IA sem perder autenticidade no branding** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/como-usar-ia-branding-autenticidade?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/d4c6a02d-a005-4538-8b9b-5a03931dc95c/agente-de-ia-que-qualifica-leads.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=51efe23af1de2f7506907ae55155019dca00425f6863f58730e54b880db69909&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fagente-ia-qualifica-leads-crm&w=750&q=75)\\
\\
Agentes IA\\
\\
**Como construir um agente de IA que qualifica leads no seu CRM** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/agente-ia-qualifica-leads-crm?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/fb399031-5e9a-4cad-82c1-34e7fa91de74/debug-com-ia.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=ed06f3ee0ccc1472501c70a8bca87f8e209419133a5bc20fa7d586bb5bc30cee&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fdebugar-com-ia-descrever-bug-para-resolver&w=750&q=75)\\
\\
Debug\\
\\
**Debugar com IA: como descrever um bug para a IA resolver de verdade** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/debugar-com-ia-descrever-bug-para-resolver?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/c40b3ae5-3089-4ae2-81ea-7206850c52ea/codigo-ia-review.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=e3a08f5bec4556fe78f29dc96e55ca1b6cefe941e15a62305309e50f6187645d&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fia-revisar-codigo-prompts-code-review&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Como usar IA para revisar seu próprio código** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/ia-revisar-codigo-prompts-code-review?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/41e72ffc-37da-432f-b739-3217ba2b2b44/testes-com-ia.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=bedc17f2a7440bc7fd7b115407698b37ad5ae45c4d1cbeba28604df4f607e666&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fescrever-testes-com-ia-chatgpt-vitest&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Como montar um contexto de projeto para a IA não te dar respostas genéricas** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/escrever-testes-com-ia-chatgpt-vitest?)

[![https://prod-files-secure.s3.us-west-2.amazonaws.com/16e650f5-0166-4070-bc62-f74179e2cfbd/fa614ea4-f204-47d1-97f0-1987f817d594/maxresdefault_%282%29.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=ASIAZI2LB4667WJ6SUS5%2F20261201%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20261201T160337Z&X-Amz-Expires=3600&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEHAaCXVzLXdlc3QtMiJGMEQCIEWUcuxYMzVLbJheeqHUu17HYrmlYVoaMG2qkJGybPEAAiAzuhRX3RMQBwek8qASewMglgo2Rhz6%2FYM0EKiercp5sir%2FAwg5EAAaDDYzNzQyMzE4MzgwNSIMMSBeFtCal1lQzWjvKtwDN1NXOd7Gl4rg3ZjshyuJ%2FMED1oL%2FP4ZAwmxKfoPC0hXTeexIYzWi9U0vKUonx4ungXbq244nGbFjH0LPBRYWZ5UzpPNgi6UAf5GOqWMf%2Bd14l%2BJAygndAdzQKsHalDvNIwKTZJqU4xCNVHBmxUhXPmlI4bkeJ3pkembbaGfl00JYziFRKyqoqe0UPPSIGErApInR5rD7SAffCsCJfuw1RVS0VRKr1%2BabwqjFw4Nl0wBho4idfOhe57k1a0VTkiCx%2FblxA6dAiLjLuVhbp1m9Dq%2Ft1w0dsUCh%2F8Om1P9zVjo650hKjFdD4jlU6Q%2Bi1OT8ShxKcb1P8cVFIE%2F5Bq0csKMgjegfs3l49H9Yxipe6WkEkUzTA1FtRLNEc2CNgvkCUwDBg6DTmpjG7vgAN46KYYTu0cMvaaRSH3ArAKTdUbqWx8PIX78J1vrvAK4AkgxpCUS9lasT%2Bx1KR0TX%2FJYyvHYc0UI8QjhTynVONi0d%2BU34jFdh47l5ZwAQNp%2FeEx082BLjQ3AoW%2Fi5D1fraC4IT%2F3iMPVzvutXBMWSGXfJqFCOzEEwQNHLTVtg0gR5WOYmesmoI7BI%2Bm19jkiVVIil57KHKWk%2FPwVKOAT0e7vU581%2By%2F8uK%2BIIt5DI4PcwpN672AY6pgFM32pP%2Fy8AsKO%2FrOo6JjBGVQ2OjS7Q7seJSwj7RHLhHZsMnsyB4gCTELIcyEJrHs7RIm3sMssd66ytx1o1qiiw4e%2Bl0JJEHfgKinGzaXumUVDF%2F%2FeLL8f57ygTV9%2FmtseYNlceTc%2BuIhPSVPp64ToN74AVYuGoC01NEAK0%2FSxdP8Z5n7CfvtBRF8mS2FTM71q3EwVxHl35f7QIBwbfWOI1KBPlbPX1&X-Amz-Signature=c73fac56420a9242ad8eb40ea032d65399532c9ba5836c454161feaaba71c916&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdhacqpmth%2Fimage%2Fupload%2Ff_auto%2Cq_auto%2Fv1%2Fblog-rocketseat%2Fhalf-wriggle-programacao-otimize-execucoes-longas-ia&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Half wriggle na programação: otimize execuções longas com IA** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/half-wriggle-programacao-otimize-execucoes-longas-ia?)

[![inteligencia-artificial](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fstar-lab%2Fblog%2FOGs%2Finteligencia-artificial.png&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Tipos de tarefas em machine learning: regressão, classificação e clusterização** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/tipos-tarefas-machine-learning-regressao-classificacao-clusterizacao?)

[![inteligencia-artificial](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fstar-lab%2Fblog%2FOGs%2Finteligencia-artificial.png&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**O que é RAG? A revolução que torna a IA generativa muito mais inteligente** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/o-que-e-rag-retrieval-augmented-generation?)

[![inteligencia-artificial](https://www.rocketseat.com.br/blog/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fstar-lab%2Fblog%2FOGs%2Finteligencia-artificial.png&w=750&q=75)\\
\\
Inteligência Artificial\\
\\
**Como usar IA no trabalho sem saber programar** \\
\\
![Rocketseat](https://www.rocketseat.com.br/blog/_next/image?url=%2Fblog%2F_next%2Fstatic%2Fmedia%2Frocketseat.0cc580d8.jpeg&w=128&q=100)\\
\\
Rocketseat](https://www.rocketseat.com.br/blog/artigos/post/como-usar-ia-sem-saber-programar?)

![Imagem contendo uma carta e um símbolo de check](https://www.rocketseat.com.br/blog/_next/static/media/mail-check.2f511698.svg)

Newsletter **Receba conteúdos inéditos e novidades gratuitamente**

Assinar agora

Autorizo o envio de comunicações por e-mail ou qualquer outro meio e concordo com os [Termos](https://www.rocketseat.com.br/terms) e [Políticas de privacidade.](https://www.rocketseat.com.br/privacy)

[OFERTA](https://www.rocketseat.com.br/blog/artigos/post/orquestracao-de-ia-como-combinar-modelos# "Ver oferta do evento")