/*
 * FREAKY — configuração
 * ----------------------------------------------------------------------------
 * tmdbToken: cole aqui o "Token de Acesso de Leitura da API" (v4, começa com "eyJ")
 *            ou a chave de API v3 (32 caracteres). Pegue de graça em
 *            https://www.themoviedb.org/settings/api
 *            Vazio = o site usa as artes geradas, como antes.
 *
 * Atenção: como o site é estático, o token fica visível para quem abrir o código.
 * O token de leitura do TMDB é feito para isso, mas não use um token com
 * permissão de escrita. Quando o site ganhar um servidor, mova a chamada para lá.
 */
window.FREAKY_CONFIG = {
  tmdbToken: ''
};
