/* Every word spoken or sent in the chats, for all options. The language is mixed, as people really speak:
   Hindi words are in Hindi script, never in English letters, and English words stay in English */
window.EQ_TALK = (() => {
  'use strict';
  const HELLO = 'नमस्ते आंटी! मैं Equal हूँ, Ashish का assistant. उन्होंने मुझसे कहा कि आपको call करके बताऊँ, वो आपको याद कर रहे हैं।';
  const GREET = '“नमस्ते आंटी! मैं Equal हूँ, Ashish का assistant. वो अभी काम में busy हैं, और उन्होंने मुझसे कहा कि आपको call करके बताऊँ, वो आपको याद कर रहे हैं।”'; // the default: English, Hindi
  const GREET_HI = '“नमस्ते आंटी! मैं Equal हूँ, आशीष का असिस्टेंट। वो अभी काम में व्यस्त हैं, और उन्होंने मुझसे कहा कि आपको कॉल करके बताऊँ कि वो आपको याद कर रहे हैं।”';
  const GREET_EN = '“Hello Aunty! I’m Equal, Ashish’s assistant. He’s in the middle of his day, and he asked me to call and tell you he’s thinking of you.”';
  const MOM = ['Aww, मेरा बेटा! But आप कौन बोल रहे हो?', 'उसको बोलना I’m so proud of him. और खाना time पे खाए।'];
  const LINES = [['eq', HELLO], ['mom', MOM[0]], ['eq', 'मैं उनके phone पर AI assistant हूँ, आंटी। जब वो busy हों, तो call मुझे आती है, और आपका message उन तक पहुँच जाता है।'], ['mom', MOM[1]]];
  const VISIT = 'मैं Sunday को आऊँगा', BP = 'BP tablet का पूछो', TONIGHT = 'मैं रात को call करूँगा';
  const EXTRAS = [['visit', '🚗', VISIT, VISIT], ['bp', '💊', BP, BP]];
  // what the sample voice says in Option 4, on each screen
  const WORDS = { home: 'Mom को call करके बोलो, मैं उन्हें याद कर रहा हूँ', pre: 'ये भी बोलना, मैं रात को call करूँगा', call: 'उनको बोलना, मैं रात को call करूँगा', chat: TONIGHT };
  // how Equal passes a message on to Mom. Known messages become a real sentence, and anything else is repeated as it was said
  const KNOWN = { [VISIT]: 'आंटी, Ashish Sunday को आपसे मिलने आएँगे।', [BP]: 'आंटी, Ashish पूछ रहे हैं, आपने आज BP की tablet ली?', [TONIGHT]: 'आंटी, Ashish आपको रात को call करेंगे।', [WORDS.call]: 'आंटी, Ashish आपको रात को call करेंगे।' };
  const relay = t => KNOWN[t] || `आंटी, Ashish कह रहे हैं: “${t}”`;
  const greet = lang => lang === 'Hindi' ? GREET_HI : lang === 'English' ? GREET_EN : GREET;
  return { HELLO, GREET, GREET_HI, GREET_EN, MOM, AFTER: `Aww, मेरा बेटा! ${MOM[1]}`, LINES, EXTRAS, TONIGHT, WORDS, relay, greet };
})();
