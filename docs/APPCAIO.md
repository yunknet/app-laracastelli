# Versão appcaio

O login original abre a anamnese apenas para contas sem plano. Quem já respondeu entra no Início. Perfil permite atualizar a anamnese. Treinos, Ficha, Alimentação, Bônus e Administração permanecem na navegação original. As rotas antigas /anterior e /equipe.html redirecionam à raiz.

## Dados e compatibilidade

- A inicialização acrescenta planos, uma linha por usuário. A alteração não exige recriar o banco, importar contas, reiniciar prazos de bônus ou converter member_state. A rotina anterior de recuperação de bônus legados permanece ativa.
- A anamnese fica em memória até a confirmação final. O plano novo começa sem importar automaticamente o histórico antigo. Excluir o plano limpa apenas a linha lógica da aluna e guarda a revisão para impedir que outra tela restaure uma cópia antiga. Backups anteriores podem conter registros.
- A API exige sessão, autorização na anamnese e revisão para gravações. Em conflito, recarregar recupera o último plano salvo. A senha provisória configurada exige troca para acessar o novo plano. A troca de senha encerra outras sessões.
- Treinos, ilustrações, alimentação e regras ficam em public/novo. As doses fixas de suplementos foram omitidas. Validar os critérios e as recomendações com os profissionais responsáveis antes de disponibilizar às alunas.

## Antes de produção

1. Usar banco PostgreSQL isolado para testes. Nunca executar npm test com DATABASE_URL apontando para a produção. Conferir checkout, renovação, reembolso e acesso aos bônus em homologação com credenciais próprias. Rotacionar segredos que já tenham sido expostos.
2. Fazer backup completo do PostgreSQL e das mídias e testar a restauração em ambiente separado. Conferir permissões de criação da tabela e proteção dos backups.
3. Conferir uma conta ativa, uma suspensa, uma administrativa e uma com bônus antigo. Para voltar ao fluxo anterior, restaurar a versão do código anterior preservando o banco e a tabela planos. Não apagar volumes.
