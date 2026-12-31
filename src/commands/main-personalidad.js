// /personalidad — alterna entre la voz de Rory Mercury y el bot genérico
import { getModo, setModo, aplicar, PACKS } from '../../lib/personalidad.js'

let handler = async (m, { args, usedPrefix }) => {
    const pedido = (args[0] || '').toLowerCase()

    if (!pedido) {
        const actual = getModo()
        return m.reply(`🎭 *Personalidad actual:* ${actual === 'miku' ? '🌸 Miku Nakano' : actual === 'rory' ? '⚔️ Rory Mercury' : '🤖 Bot genérico'}\n\nCambiar a Miku: *${usedPrefix}personalidad miku*\nCambiar a Rory: *${usedPrefix}personalidad rory*\nVolver a genérico: *${usedPrefix}personalidad generico*`)    }

        if (!['miku', 'rory', 'generico'].includes(pedido)) {
        return m.reply(`🌸 Modo no reconocido: *${pedido}*\n\nOpciones: *miku*, *rory* o *generico*`)
    }

    const antes = getModo()
    setModo(pedido)
    aplicar()
        if (pedido === 'miku') {
        return m.reply(antes === 'miku'
            ? '🌸 Y-ya estaba aquí... ¿me estabas buscando?'
            : '🌸 ¡H-hola! Soy *Miku Nakano*... Mis textos ahora suenan como yo, y sin reiniciar, ¿e-está bien así?')
    }

    if (pedido === 'rory') {
        return m.reply(antes === 'rory'
            ? 'ꕤ Fufufu~ ¿me pides que sea yo misma estando siéndolo? Qué mortal tan curioso... ya lo estaba, por supuesto.~'
            : 'ꕤ Fufufu~ la apóstol Rory Mercury ha despertado. Mis textos ahora tienen el filo de mi halberd... y sin reiniciar, que hasta los dioses se sorprenden.~')
    }
    return m.reply(antes === 'generico'
        ? `ꕤ El modo genérico ya estaba activo.\n> Volver a Miku: *${usedPrefix}personalidad miku*`
        : 'ꕤ Personalidad genérica activada. Los textos vuelven a ser los de siempre (también en vivo).')
}

handler.help = ['personalidad <miku|rory|generico>']
handler.tags = ['owner']
handler.command = ['personalidad', 'estilobot', 'vocemiku', 'vocerory']
handler.rowner = true

export default handler
