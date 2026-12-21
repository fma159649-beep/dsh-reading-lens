window.__ModuleLoader__.load({
  id: '@local/reading-lens',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'reading-lens';
    const ANALYZE_PATH = '/api/reading-lens/analyze';
    const MAX_INPUT_CHARS = 30000;
    const MAX_MEMORY_RECORDS = 30;
    const MEMORY_KEY = 'reading-lens:memory:v1';
    const LANGUAGE_SUBJECTS = new Set(['语文', '英语']);
    const SUBJECT_KEYS = {
      '语文': 'subject.语文',
      '英语': 'subject.英语',
      '数学': 'subject.数学',
      '物理': 'subject.物理',
      '化学': 'subject.化学',
      '生物': 'subject.生物',
      '历史': 'subject.历史',
      '地理': 'subject.地理',
      '政治': 'subject.政治',
      '其他': 'subject.其他',
    };
    const MAX_TEXT_FILE_BYTES = 2 * 1024 * 1024;
    const MAX_WORD_FILE_BYTES = 15 * 1024 * 1024;
    const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
    const MAX_DOCX_XML_BYTES = 12 * 1024 * 1024;
    const WORD_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    const IMAGE_MEDIA_TYPES = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
    };
    const IMAGE_TYPE_BY_MIME = {
      'image/png': 'image/png',
      'image/jpeg': 'image/jpeg',
      'image/webp': 'image/webp',
    };
    const TRANSLATION_GENRES = new Set(['文言文', '古诗', '英语短文']);
    const GENRE_KEYS = {
      '文言文': 'genre.classical',
      '古诗': 'genre.poetry',
      '英语短文': 'genre.english',
      '现代文': 'genre.modern',
      '故事': 'genre.story',
    };
    const HINT_KEYS = {
      '文言文': 'analysis.hint.文言文',
      '古诗': 'analysis.hint.古诗',
      '英语短文': 'analysis.hint.英语短文',
      '现代文': 'analysis.hint.现代文',
      '故事': 'analysis.hint.故事',
    };
    const LEVEL_KEYS = ['', 'difficulty.1', 'difficulty.2', 'difficulty.3', 'difficulty.4', 'difficulty.5'];
    const SERVER_ERROR_KEYS = {
      NO_MODEL: 'error.server.noModel',
      TIMEOUT: 'error.server.timeout',
      MODEL_AUTH: 'error.server.auth',
      MODEL_QUOTA: 'error.server.quota',
      MODEL_BUSY: 'error.server.busy',
      MODEL_TRUNCATED: 'error.server.truncated',
      MODEL_BAD_JSON: 'error.server.badJson',
      MODEL_INCOMPLETE: 'error.server.incomplete',
      MODEL_ABORTED: 'error.server.incomplete',
      MODEL_ERROR: 'error.server.modelError',
      INTERNAL: 'error.server.internal',
      EMPTY_INPUT: 'error.emptyText',
      INPUT_TOO_LONG: 'error.server.inputTooLong',
      BODY_TOO_LARGE: 'error.server.bodyTooLarge',
      MODEL_NO_VISION: 'error.server.noVision',
      IMAGE_UNSUPPORTED: 'error.server.imageUnsupported',
      IMAGE_INVALID: 'error.server.imageInvalid',
      IMAGE_TOO_LARGE: 'error.server.imageTooLarge',
      BAD_REQUEST: 'error.server.badRequest',
      CONTENT_TYPE: 'error.server.badRequest',
      ORIGIN: 'error.server.badRequest',
      METHOD_NOT_ALLOWED: 'error.server.badRequest',
    };

    const DICTS = {
      zh: {
        'nav.label': '阅见 · 阅读分析',
        'brand.name': '阅见',
        'brand.tagline': '把一篇阅读材料，读成一张清晰的地图。',
        'brand.capabilities': '文本 · Word · 图片 · 五种文体精读',
        'feature.difficulty': '题目难度 1–5',
        'feature.subject': '先辨学科',
        'feature.byGenre': '分文体精读',
        'feature.golden': '金句圈画',
        'feature.formats': 'Word / 图片识别',
        'drop.title': '把文档或图片拖到这里',
        'drop.subtitle': '松开后自动判断学科、填入填空，按文体翻译或赏析，并为每道题打上难度分。',
        'drop.choose': '选择文档或图片',
        'drop.or': '也可以',
        'drop.paste': '粘贴文本',
        'drop.formats': '支持 .txt / .md / .docx / PNG / JPG / WebP · 单次最多 30,000 字',
        'drop.privacy': '文本与 Word 在本地读取；图片经 DSH 附件存储交给默认模型。成功结果会记入本机记忆。',
        'drag.title': '松开，开始细读',
        'drag.subtitle': '支持 .txt / .md / .docx / PNG / JPG / WebP',
        'paste.title': '粘贴文章与题目',
        'paste.placeholder': '把要分析的文章、古诗或题目粘贴到这里…',
        'paste.submit': '开始分析',
        'paste.cancel': '收起',
        'paste.count': '{count} / 30,000 字',
        'paste.fileName': '粘贴的文本',
        'paste.overLimit': '已超过 30,000 字上限，请拆成较短的文本后再分析。',
        'action.chooseOther': '换一篇文档',
        'action.retry': '再试一次',
        'action.cancel': '取消分析',
        'loading.title': '正在细读这份文档',
        'loading.imageTitle': '正在识别这张图片',
        'loading.hint1': '正在判断学科、辨认题目与填空…',
        'loading.hint2': '正在按文体组织翻译、赏析与评分…',
        'loading.hint3': '内容较多，模型仍在认真分析，请稍候…',
        'loading.imageHint1': '正在识别图片中的文字与版式…',
        'loading.imageHint2': '正在组织题目评分与分文体解析…',
        'loading.imageHint3': '图片内容较多，模型仍在认真识别与分析…',
        'loading.imageMeta': '{name} · 图片识别中 · 已用时 {seconds} 秒',
        'loading.elapsed': '已用时 {seconds} 秒',
        'error.title': '这次没有分析成功',
        'error.hint': '如果多次失败，请检查默认模型、网络连接，或稍后再试。',
        'error.emptyFile': '文件是空的，换一份带文字的文档试试。',
        'error.unsupported': '暂不支持「{name}」。请使用 .txt、.md、.docx 或 PNG / JPG / WebP 图片。',
        'error.tooBigText': '文本文件超过 2 MB，请精简后再试。',
        'error.tooBigWord': 'Word 文档超过 15 MB，请精简后再试。',
        'error.tooBigImage': '图片超过 15 MB，请缩小后再试。',
        'error.legacyDoc': '暂不支持旧版 .doc 文件。请在 Word 中另存为 .docx 后再拖入。',
        'error.badDocx': '无法读取这个 Word 文档。它可能已损坏或加密；请在 Word 中取消密码保护并另存为 .docx 后重试。',
        'error.docxEmpty': '这个 Word 文档里没有可提取的正文文字。如果内容是扫描图片，请把页面导出为 PNG / JPG / WebP 图片后再识别。',
        'error.imageRead': '读取图片失败。请确认它是有效的 PNG、JPG 或 WebP 图片。',
        'error.tooLong': '文档共 {count} 字，超过单次 {limit} 字上限。请拆分后分篇分析。',
        'error.emptyText': '还没有可以分析的文字。',
        'error.readFailed': '读取文件失败，请确认文件没有被其他程序占用。',
        'error.network': '无法连接分析服务。请确认「阅见」插件已启用，然后重试。',
        'error.auth': '无法访问分析服务，请刷新页面后再试。',
        'error.badResponse': '分析服务返回了无法识别的内容，请重试。',
        'error.hintNoRetry': '请根据上面的提示调整后再试。',
        'error.server.noModel': '尚未配置可用的分析模型。请先在设置中选择默认模型，再重试。',
        'error.server.timeout': '分析超时，请稍后重试，或拆分文档后再分析。',
        'error.server.auth': '模型服务鉴权失败，请检查当前模型账户或 API Key。',
        'error.server.quota': '模型账户额度不足，请检查账户余额后重试。',
        'error.server.busy': '模型服务繁忙或触发限流，请稍后再试。',
        'error.server.truncated': '模型输出达到长度上限，内容未完整生成。请重试，或拆分文档后再分析。',
        'error.server.badJson': '模型返回的结果不完整，请再试一次。',
        'error.server.incomplete': '模型没有返回完整的分析结果，请再试一次。',
        'error.server.modelError': '模型调用失败，请稍后重试。',
        'error.server.internal': '分析服务出现意外错误，请稍后重试。',
        'error.server.inputTooLong': '文档超过单次长度上限，请拆分后分篇分析。',
        'error.server.bodyTooLarge': '上传内容过大，请缩小图片或缩短文档后再试。',
        'error.server.noVision': '当前默认模型不支持图片输入。请在设置中切换到支持视觉的模型（例如 DeepSeek-V4.1-Flash）后再试。',
        'error.server.imageUnsupported': '图片格式不受支持。请使用 PNG、JPG 或 WebP 图片。',
        'error.server.imageInvalid': '无法读取这张图片。请确认它是有效的 PNG、JPG 或 WebP 图片。',
        'error.server.imageTooLarge': '图片超过模型服务允许的大小或尺寸，请压缩或缩小后再试。',
        'error.server.badRequest': '请求无法处理，请刷新页面后再试。',
        'summary.completed': '阅读分析完成',
        'summary.passages': '{count} 篇选文',
        'summary.questions': '{count} 道题目',
        'summary.noQuestions': '未检出题目',
        'summary.elapsed': '用时 {seconds} 秒',
        'summary.nonLanguageNote': '非语言学科 · 不圈画金句',
        'summary.fillIns': '{count} 处填空已补全',
        'subject.badge': '学科 · {subject}',
        'subject.语文': '语文',
        'subject.英语': '英语',
        'subject.数学': '数学',
        'subject.物理': '物理',
        'subject.化学': '化学',
        'subject.生物': '生物',
        'subject.历史': '历史',
        'subject.地理': '地理',
        'subject.政治': '政治',
        'subject.其他': '其他',
        'fillIns.title': '填空补全',
        'fillIns.count': '{count} 处',
        'fillIns.answerLabel': '填入',
        'fillIns.note': '由 AI 根据上下文填写，仅供参考。',
        'questions.title': '题目难度',
        'questions.legend': '1 入门 · 5 挑战',
        'questions.count': '{count} 题',
        'questions.rationale': '评分依据',
        'questions.noRationale': '暂无评分依据。',
        'questions.emptyTitle': '没有发现独立题目',
        'questions.emptyBody': '这篇文档只做了阅读解析。如果原文含有题目，请检查题目文字是否完整。',
        'difficulty.1': '入门',
        'difficulty.2': '较易',
        'difficulty.3': '中等',
        'difficulty.4': '较难',
        'difficulty.5': '挑战',
        'difficulty.aria': '难度 {score} / 5，{label}',
        'difficulty.average': '平均 {score} / 5',
        'analysis.original': '原文',
        'analysis.originalHint': '金句已在文中圈画；悬停右侧金句可对照，点击可定位原文。',
        'analysis.originalHintPlain': '文档原文。',
        'analysis.originalImage': '图片识别原文',
        'analysis.originalImageHint': '以下原文由模型识别；金句已圈画，悬停右侧可对照，点击可定位。',
        'analysis.transcriptionNote': '识别提示',
        'analysis.translation': '全文翻译',
        'analysis.keyPoints': '重难点',
        'analysis.emotion': '情感解析',
        'analysis.golden': '金句圈画',
        'analysis.gist': '选文速览',
        'analysis.noGolden': '这次没有圈出金句，可以再分析一次。',
        'analysis.locate': '在原文中查看这句话',
        'analysis.locateFailed': '未能在原文中精确定位（模型可能改写了引文）。',
        'analysis.passageFallback': '选文 {index}',
        'analysis.untitled': '未命名文档',
        'analysis.goldenItem': '金句 {index}',
        'genre.classical': '文言文',
        'genre.poetry': '古诗',
        'genre.english': '英语短文',
        'genre.modern': '现代文',
        'genre.story': '故事',
        'analysis.hint.文言文': '逐句落实 · 还原语气',
        'analysis.hint.古诗': '保留意象 · 译出诗味',
        'analysis.hint.英语短文': '译成自然流畅的现代汉语',
        'analysis.hint.现代文': '沿着情感起伏，读懂文字背后的人',
        'analysis.hint.故事': '沿着情感起伏，读懂文字背后的人',
        'file.chars': '{chars} 字',
        'file.textTag': '文本',
        'file.wordTag': 'Word 正文',
        'file.imageTag': '图片识别',
        'model.poweredBy': '由 {model} 解析',
        'footer.disclaimer': 'AI 解析仅供学习参考。',
        'memory.button': '记忆 {count}',
        'memory.title': '记忆',
        'memory.desc': '阅见自动保存每次成功识别的原文与结果，仅存在本机浏览器中。',
        'memory.back': '返回拖入页',
        'memory.emptyTitle': '还没有记忆',
        'memory.emptyBody': '完成一次文本、Word 或图片分析后，识别内容与结果会自动保存在这里。',
        'memory.delete': '删除记忆：{name}',
        'memory.meta': '{time} · {chars} 字 · {questions} 题',
        'memory.countLabel': '共 {count} 条记忆',
        'a11y.chooseFile': '选择文本文档、Word 文档或图片',
      },
      en: {
        'nav.label': 'Reading lens',
        'brand.name': 'Reading lens',
        'brand.tagline': 'Turn a reading passage into a clear map of meaning.',
        'brand.capabilities': 'Text · Word · Images · Five genres',
        'feature.difficulty': 'Question levels 1–5',
        'feature.subject': 'Subject first',
        'feature.byGenre': 'Genre-aware close reading',
        'feature.golden': 'Golden sentences highlighted',
        'feature.formats': 'Word & image recognition',
        'drop.title': 'Drop a document or image here',
        'drop.subtitle': 'Release it to detect the subject, fill in blanks, translate or interpret by genre, and score every question.',
        'drop.choose': 'Choose a document or image',
        'drop.or': 'or',
        'drop.paste': 'paste text instead',
        'drop.formats': 'Supports .txt / .md / .docx / PNG / JPG / WebP · up to 30,000 characters',
        'drop.privacy': 'Text and Word bodies are read locally. Images go through DSH attachment storage to your default model. Every successful result is saved to this browser’s memory.',
        'drag.title': 'Release to start reading',
        'drag.subtitle': 'Supports .txt / .md / .docx / PNG / JPG / WebP',
        'paste.title': 'Paste a passage and its questions',
        'paste.placeholder': 'Paste the passage, poem, or questions to analyze…',
        'paste.submit': 'Start analysis',
        'paste.cancel': 'Close',
        'paste.count': '{count} / 30,000 characters',
        'paste.fileName': 'Pasted text',
        'paste.overLimit': 'This text is over the 30,000-character limit. Split it into shorter texts first.',
        'action.chooseOther': 'New document',
        'action.retry': 'Try again',
        'action.cancel': 'Cancel analysis',
        'loading.title': 'Reading closely…',
        'loading.imageTitle': 'Reading this image…',
        'loading.hint1': 'Detecting the subject, fill-ins, passages, and questions…',
        'loading.hint2': 'Shaping translations, interpretation, and scores…',
        'loading.hint3': 'This is a longer document. The model is still working…',
        'loading.imageHint1': 'Reading the text and layout from the image…',
        'loading.imageHint2': 'Scoring the questions and shaping the genre-aware analysis…',
        'loading.imageHint3': 'This image is dense. The model is still reading and analyzing…',
        'loading.imageMeta': '{name} · Recognizing image · {seconds} s elapsed',
        'loading.elapsed': '{seconds} s elapsed',
        'error.title': 'This analysis did not finish',
        'error.hint': 'If it keeps failing, check your default model and connection, or try again later.',
        'error.emptyFile': 'The file is empty. Choose a document that contains text.',
        'error.unsupported': '“{name}” is not supported. Use .txt, .md, .docx, or a PNG / JPG / WebP image.',
        'error.tooBigText': 'This text file is larger than 2 MB. Shorten it and try again.',
        'error.tooBigWord': 'This Word document is larger than 15 MB. Shorten it and try again.',
        'error.tooBigImage': 'This image is larger than 15 MB. Resize it and try again.',
        'error.legacyDoc': 'Legacy .doc files are not supported. Save the file as .docx in Word, then drop it again.',
        'error.badDocx': 'This Word document could not be read. It may be damaged or encrypted; remove password protection in Word, save it as .docx, and try again.',
        'error.docxEmpty': 'No body text could be extracted from this Word document. If it is a scanned image, export the pages as PNG / JPG / WebP images and drop those instead.',
        'error.imageRead': 'The image could not be read. Make sure it is a valid PNG, JPG, or WebP file.',
        'error.tooLong': 'This document has {count} characters, over the {limit}-character limit. Split it and analyze each part.',
        'error.emptyText': 'There is no text to analyze yet.',
        'error.readFailed': 'The file could not be read. Make sure another program is not using it.',
        'error.network': 'Cannot reach the analysis service. Check that Reading lens is enabled, then try again.',
        'error.auth': 'Cannot access the analysis service. Refresh the page and try again.',
        'error.badResponse': 'The analysis service returned an unrecognized response. Please try again.',
        'error.hintNoRetry': 'Follow the message above, then try again.',
        'error.server.noModel': 'No analysis model is configured. Choose a default model in Settings, then try again.',
        'error.server.timeout': 'Analysis timed out. Try again, or split the document into smaller parts.',
        'error.server.auth': 'The model service rejected the credentials. Check the current model account or API key.',
        'error.server.quota': 'The model account has insufficient balance. Check the account and try again.',
        'error.server.busy': 'The model service is busy or rate-limited. Try again shortly.',
        'error.server.truncated': 'The model response reached its length limit. Try again or split the document.',
        'error.server.badJson': 'The model returned an incomplete result. Try again.',
        'error.server.incomplete': 'The model did not return a complete result. Try again.',
        'error.server.modelError': 'The model call failed. Please try again later.',
        'error.server.internal': 'The analysis service hit an unexpected error. Try again later.',
        'error.server.inputTooLong': 'This document is over the length limit. Split it and analyze each part.',
        'error.server.bodyTooLarge': 'The upload is too large. Resize the image or shorten the document and try again.',
        'error.server.noVision': 'The current default model does not accept images. Choose a vision-capable model in Settings (for example DeepSeek-V4.1-Flash), then try again.',
        'error.server.imageUnsupported': 'This image format is not supported. Use a PNG, JPG, or WebP image.',
        'error.server.imageInvalid': 'The image could not be read. Make sure it is a valid PNG, JPG, or WebP file.',
        'error.server.imageTooLarge': 'The image exceeds the model service size or dimension limit. Compress or resize it and try again.',
        'error.server.badRequest': 'The request could not be processed. Refresh the page and try again.',
        'summary.completed': 'Analysis complete',
        'summary.passages': '{count} passages',
        'summary.questions': '{count} questions',
        'summary.noQuestions': 'No questions detected',
        'summary.elapsed': '{seconds} s',
        'summary.nonLanguageNote': 'Non-language subject · no golden-sentence marking',
        'summary.fillIns': '{count} blanks filled',
        'subject.badge': 'Subject · {subject}',
        'subject.语文': 'Chinese',
        'subject.英语': 'English',
        'subject.数学': 'Mathematics',
        'subject.物理': 'Physics',
        'subject.化学': 'Chemistry',
        'subject.生物': 'Biology',
        'subject.历史': 'History',
        'subject.地理': 'Geography',
        'subject.政治': 'Politics',
        'subject.其他': 'Other',
        'fillIns.title': 'Filled blanks',
        'fillIns.count': '{count} blanks',
        'fillIns.answerLabel': 'Answer',
        'fillIns.note': 'Filled in by AI from context; use as reference.',
        'questions.title': 'Question difficulty',
        'questions.legend': '1 starter · 5 challenge',
        'questions.count': '{count} questions',
        'questions.rationale': 'Why this level',
        'questions.noRationale': 'No rationale was returned.',
        'questions.emptyTitle': 'No standalone questions found',
        'questions.emptyBody': 'This document received a reading analysis only. If it contains questions, check that their text is complete.',
        'difficulty.1': 'Starter',
        'difficulty.2': 'Easy',
        'difficulty.3': 'Medium',
        'difficulty.4': 'Hard',
        'difficulty.5': 'Challenge',
        'difficulty.aria': 'Difficulty {score} of 5, {label}',
        'difficulty.average': 'Average {score} / 5',
        'analysis.original': 'Original text',
        'analysis.originalHint': 'Golden sentences are marked in the text. Hover a note on the right to compare, or click it to locate the quote.',
        'analysis.originalHintPlain': 'The document as provided.',
        'analysis.originalImage': 'Recognized image text',
        'analysis.originalImageHint': 'This text was transcribed by the model. Golden sentences are marked; hover a note on the right to compare, or click it to locate the quote.',
        'analysis.transcriptionNote': 'Recognition note',
        'analysis.translation': 'Full translation',
        'analysis.keyPoints': 'Key and difficult points',
        'analysis.emotion': 'Emotional reading',
        'analysis.golden': 'Golden sentences',
        'analysis.gist': 'At a glance',
        'analysis.noGolden': 'No golden sentences were marked this time. Try analyzing again.',
        'analysis.locate': 'Find this sentence in the original text',
        'analysis.locateFailed': 'Could not locate this quote exactly in the original (the model may have paraphrased it).',
        'analysis.passageFallback': 'Passage {index}',
        'analysis.untitled': 'Untitled document',
        'analysis.goldenItem': 'Golden sentence {index}',
        'genre.classical': 'Classical Chinese',
        'genre.poetry': 'Classical poetry',
        'genre.english': 'English passage',
        'genre.modern': 'Modern prose',
        'genre.story': 'Story',
        'analysis.hint.文言文': 'Word by word · keep the voice',
        'analysis.hint.古诗': 'Keep the images · keep the poem',
        'analysis.hint.英语短文': 'Natural, fluent Chinese',
        'analysis.hint.现代文': 'Follow the feeling between the lines',
        'analysis.hint.故事': 'Follow the feeling between the lines',
        'file.chars': '{chars} characters',
        'file.textTag': 'Text',
        'file.wordTag': 'Word body',
        'file.imageTag': 'Image recognition',
        'model.poweredBy': 'Analyzed by {model}',
        'footer.disclaimer': 'AI analysis is for study reference.',
        'memory.button': 'Memory {count}',
        'memory.title': 'Memory',
        'memory.desc': 'Reading lens automatically keeps each successful input text and result in this browser only.',
        'memory.back': 'Back to drop page',
        'memory.emptyTitle': 'No memories yet',
        'memory.emptyBody': 'After a text, Word, or image analysis finishes, its content and result are saved here automatically.',
        'memory.delete': 'Delete memory: {name}',
        'memory.meta': '{time} · {chars} characters · {questions} questions',
        'memory.countLabel': '{count} memories',
        'a11y.chooseFile': 'Choose a text document, Word document, or image',
      },
    };

    const CSS = `
.rl-page, .rl-page * { box-sizing: border-box; }
.rl-page {
  position: relative;
  flex: 1 1 auto;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.6;
  background:
    radial-gradient(900px 480px at 8% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent), transparent 72%),
    var(--dsw-alias-bg-base);
}
.rl-shell {
  width: 100%;
  max-width: 1180px;
  min-height: 100%;
  margin: 0 auto;
  padding: 28px clamp(20px, 4vw, 46px) 46px;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  container-name: rl-shell;
}
.rl-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 22px; margin-bottom: 24px; }
.rl-brand { display: flex; align-items: center; gap: 14px; min-width: 0; }
.rl-brand-mark {
  width: 46px; height: 46px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 14px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, var(--dsw-alias-border-l1));
}
.rl-brand-name { margin: 0; font-size: 23px; line-height: 1.2; font-weight: 700; letter-spacing: 0.015em; }
.rl-brand-tagline { margin: 5px 0 0; font-size: 13px; line-height: 1.55; color: var(--dsw-alias-label-secondary); }
.rl-capabilities {
  flex: 0 0 auto; margin-top: 3px; padding: 6px 12px; border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
  color: var(--dsw-alias-label-secondary); font-size: 12px; white-space: nowrap;
}
.rl-idle { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 10px 0 22px; }
.rl-dropzone {
  position: relative; width: min(100%, 860px); min-height: 398px; overflow: hidden;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 48px 30px 34px; text-align: center;
  border: 1.5px dashed color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, var(--dsw-alias-border-l2));
  border-radius: 26px;
  background:
    radial-gradient(520px 230px at 50% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent), transparent 75%),
    var(--dsw-alias-bg-layer-1);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent),
    0 18px 46px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
  transition: border-color 180ms ease, background 180ms ease, transform 180ms ease;
}
.rl-dropzone.is-active {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, var(--dsw-alias-bg-layer-1));
  transform: translateY(-1px);
}
.rl-drop-icon {
  width: 84px; height: 84px; display: grid; place-items: center; margin-bottom: 22px; border-radius: 26px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, var(--dsw-alias-border-l1));
  box-shadow: 0 10px 28px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}
.rl-drop-title { margin: 0; font-size: 30px; line-height: 1.3; font-weight: 660; letter-spacing: -0.02em; }
.rl-drop-sub { margin: 11px 0 0; max-width: 560px; color: var(--dsw-alias-label-secondary); font-size: 15px; line-height: 1.8; }
.rl-feature-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 20px; }
.rl-feature-chip {
  display: inline-flex; align-items: center; gap: 7px; padding: 5px 11px; border-radius: 999px;
  color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.5;
  border: 1px solid var(--dsw-alias-border-l1); background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 76%, transparent);
}
.rl-feature-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--dsw-alias-brand-primary); flex: 0 0 auto; }
.rl-drop-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 12px; margin-top: 26px; }
.rl-drop-or { color: var(--dsw-alias-label-secondary); font-size: 12px; opacity: 0.8; }
.rl-drop-foot { display: flex; flex-direction: column; align-items: center; gap: 7px; margin-top: 30px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.65; }
.rl-formats, .rl-privacy { display: inline-flex; align-items: center; justify-content: center; gap: 6px; }
.rl-privacy { max-width: 610px; opacity: 0.9; }
.rl-btn {
  appearance: none; border: 1px solid transparent; border-radius: 12px; height: 42px; padding: 0 17px;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; flex: 0 0 auto;
  color: var(--dsw-alias-label-primary); background: transparent; font: inherit; font-size: 13.5px; font-weight: 580;
  line-height: 1; white-space: nowrap; cursor: pointer;
  transition: opacity 160ms ease, background 160ms ease, border-color 160ms ease, transform 160ms ease;
}
.rl-btn:active:not(:disabled) { transform: translateY(0.5px); }
.rl-btn--primary { background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.rl-btn--primary:hover:not(:disabled) { opacity: 0.86; }
.rl-btn--secondary { background: var(--dsw-alias-bg-layer-2); border-color: var(--dsw-alias-border-l1); }
.rl-btn--secondary:hover:not(:disabled) { border-color: var(--dsw-alias-border-l2); }
.rl-btn--ghost { border-color: var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.rl-btn--ghost:hover:not(:disabled) { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.rl-btn--link { height: auto; padding: 5px 7px; color: var(--dsw-alias-brand-primary); border: none; background: transparent; font-weight: 560; }
.rl-btn--link:hover { text-decoration: underline; text-underline-offset: 3px; }
.rl-btn--lg { height: 48px; padding: 0 23px; border-radius: 14px; font-size: 15px; }
.rl-btn:disabled { opacity: 0.42; cursor: not-allowed; }
.rl-btn:focus-visible, .rl-textarea:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.rl-paste-card {
  width: min(100%, 860px); padding: 25px 27px 23px; border-radius: 24px;
  background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1);
  box-shadow: 0 18px 46px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.rl-paste-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 10px; }
.rl-paste-title { margin: 0; font-size: 18px; font-weight: 660; letter-spacing: -0.008em; }
.rl-paste-count { font-size: 12px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.rl-paste-count.is-over { color: var(--dsw-alias-state-error-primary); font-weight: 600; }
.rl-textarea {
  display: block; width: 100%; min-height: 232px; resize: vertical; padding: 14px 15px;
  color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 13px;
  font: inherit; font-size: 13.5px; line-height: 1.75;
}
.rl-textarea::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.72; }
.rl-paste-warn { margin: 8px 0 0; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 1.6; }
.rl-paste-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; margin-top: 12px; }
.rl-paste-actions .rl-paste-pick { margin-right: auto; }
.rl-state { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; padding: 14px 0 34px; }
.rl-state-card {
  width: min(100%, 640px); padding: 38px 34px 32px; text-align: center;
  background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1); border-radius: 24px;
  box-shadow: 0 18px 46px color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.rl-spinner {
  width: 46px; height: 46px; margin: 0 auto 22px; border-radius: 50%;
  border: 3px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
  border-top-color: var(--dsw-alias-brand-primary);
  animation: rl-spin 900ms linear infinite;
}
.rl-state-title { margin: 0; font-size: 22px; line-height: 1.35; font-weight: 660; letter-spacing: -0.012em; }
.rl-state-message { margin: 11px 0 0; color: var(--dsw-alias-label-secondary); font-size: 14px; line-height: 1.8; overflow-wrap: anywhere; }
.rl-progress {
  position: relative; height: 4px; max-width: 320px; margin: 25px auto 15px; overflow: hidden; border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}
.rl-progress > span {
  position: absolute; top: 0; bottom: 0; width: 42%; border-radius: inherit;
  background: linear-gradient(90deg, transparent, var(--dsw-alias-brand-primary), transparent);
  animation: rl-slide 1500ms ease-in-out infinite;
}
.rl-loadmeta { margin-top: 12px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.7; overflow-wrap: anywhere; }
.rl-state-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px; margin-top: 24px; }
.rl-state--error .rl-state-card { border-top: 2px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 62%, transparent); }
.rl-error-glyph {
  width: 54px; height: 54px; display: grid; place-items: center; margin: 0 auto 18px; border-radius: 50%;
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent);
}
.rl-error-hint { margin: 16px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.7; }
.rl-drag-veil {
  position: fixed; inset: 0; z-index: 40; padding: 28px;
  display: flex; align-items: center; justify-content: center; pointer-events: none;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 82%, transparent);
  backdrop-filter: blur(3px);
}
.rl-drag-veil-inner {
  width: min(100%, 680px); padding: 54px 30px; text-align: center; border-radius: 26px;
  border: 2px dashed var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 24px 60px color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
}
.rl-drag-veil-icon {
  width: 70px; height: 70px; display: grid; place-items: center; margin: 0 auto 18px; border-radius: 22px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}
.rl-drag-veil-title { margin: 0; font-size: 25px; line-height: 1.35; font-weight: 660; }
.rl-drag-veil-sub { margin: 8px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13.5px; }
.rl-result { display: flex; flex-direction: column; gap: 16px; flex: 1 1 auto; }
.rl-filebar {
  display: flex; align-items: center; gap: 11px; padding: 9px 11px 9px 12px; min-width: 0;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 14px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 82%, transparent);
}
.rl-file-glyph {
  width: 34px; height: 34px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 10px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.rl-file-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.rl-file-name { font-size: 13px; font-weight: 600; line-height: 1.55; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rl-file-details { font-size: 12px; line-height: 1.55; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rl-filebar .rl-btn { height: 36px; padding: 0 12px; font-size: 12.5px; border-radius: 10px; }
.rl-summary {
  padding: 26px 28px 24px; border-radius: 22px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-border-l1));
  background:
    radial-gradient(560px 230px at 100% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent), transparent 76%),
    var(--dsw-alias-bg-layer-1);
  box-shadow: 0 10px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.rl-summary-top { display: flex; align-items: center; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; margin-bottom: 13px; }
.rl-eyebrow {
  display: inline-flex; align-items: center; gap: 7px; color: var(--dsw-alias-label-secondary);
  font-size: 11.5px; font-weight: 650; letter-spacing: 0.075em; line-height: 1.5; text-transform: uppercase;
}
.rl-eyebrow--accent { color: var(--dsw-alias-brand-primary); }
.rl-eyebrow-dot {
  width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-success-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-success-primary) 17%, transparent);
}
.rl-chip-row { display: flex; flex-wrap: wrap; gap: 6px; }
.rl-genre-chip {
  display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px;
  font-size: 12px; font-weight: 560; white-space: nowrap;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent);
}
.rl-doc-title { margin: 0; font-size: 30px; line-height: 1.33; font-weight: 660; letter-spacing: -0.018em; overflow-wrap: anywhere; }
.rl-overview { margin: 11px 0 0; max-width: 880px; color: var(--dsw-alias-label-secondary); font-size: 15px; line-height: 1.85; overflow-wrap: anywhere; }
.rl-summary-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 7px 8px; margin-top: 16px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.6; }
.rl-meta-dot { opacity: 0.45; }
.rl-grid {
  display: grid; grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.04fr);
  grid-template-areas: "original analysis"; gap: 16px; align-items: start;
}
.rl-original-col { grid-area: original; min-width: 0; }
.rl-analysis-col { grid-area: analysis; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.rl-card {
  min-width: 0; padding: 21px 23px 23px; border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
}
.rl-card-head { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 8px 14px; margin-bottom: 15px; }
.rl-card-title { margin: 0; font-size: 16px; line-height: 1.4; font-weight: 660; letter-spacing: -0.004em; }
.rl-card-desc { margin: 3px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.rl-card-note { display: flex; align-items: flex-start; gap: 5px; max-width: 340px; margin: 1px 0 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.6; }
.rl-card-note svg { flex: 0 0 auto; margin-top: 2px; }
.rl-count-badge {
  flex: 0 0 auto; padding: 3px 9px; border-radius: 999px; white-space: nowrap;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55;
}
.rl-reading-text {
  color: var(--dsw-alias-label-primary);
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", Georgia, serif;
  font-size: 17px; line-height: 1.96; letter-spacing: 0.012em;
}
.rl-reading-text p { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.rl-para-gap { height: 0.68em; }
.rl-transcription-note {
  display: flex; align-items: flex-start; gap: 6px; margin: 0 0 14px; padding: 8px 11px; border-radius: 9px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 28%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent);
  color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.65;
}
.rl-transcription-note strong { flex: 0 0 auto; color: var(--dsw-alias-label-primary); font-weight: 620; }
.rl-mark {
  color: inherit; padding: 1px 2px; margin: 0 -1px; border-radius: 4px; cursor: default;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 24%, transparent);
  border-bottom: 2px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 72%, transparent);
  box-decoration-break: clone; -webkit-box-decoration-break: clone;
  transition: background 160ms ease, box-shadow 160ms ease;
}
.rl-mark.is-active {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);
}
.rl-mark-sup {
  margin-left: 2px; vertical-align: super; opacity: 0.72;
  font-family: inherit; font-size: 9.5px; font-weight: 700; line-height: 1;
}
.rl-question-list { list-style: none; margin: 0; padding: 0; }
.rl-question { padding: 15px 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.rl-question:first-child { border-top: none; padding-top: 1px; }
.rl-question:last-child { padding-bottom: 1px; }
.rl-question-head { display: flex; align-items: flex-start; gap: 10px; }
.rl-question-num, .rl-passage-index {
  flex: 0 0 auto; min-width: 26px; height: 26px; display: grid; place-items: center; border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 650; line-height: 1;
  font-variant-numeric: tabular-nums;
}
.rl-question-stem { flex: 1 1 auto; min-width: 0; margin: 0; font-size: 14px; line-height: 1.74; font-weight: 520; white-space: pre-wrap; overflow-wrap: anywhere; }
.rl-question-score { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; margin: 10px 0 0 36px; }
.rl-question-rationale { margin: 8px 0 0 36px; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.78; overflow-wrap: anywhere; }
.rl-question-rationale strong { margin-right: 6px; color: var(--dsw-alias-label-primary); font-weight: 620; }
.rl-difficulty { display: inline-flex; align-items: center; gap: 7px; --rl-diff: var(--dsw-alias-brand-primary); }
.rl-difficulty--easy { --rl-diff: var(--dsw-alias-state-success-primary); }
.rl-difficulty--mid { --rl-diff: var(--dsw-alias-brand-primary); }
.rl-difficulty--hard { --rl-diff: var(--dsw-alias-state-warn-primary); }
.rl-battery { display: inline-flex; align-items: center; }
.rl-battery-shell { display: flex; align-items: center; gap: 3px; padding: 3px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.rl-battery-cell { width: 13px; height: 11px; border-radius: 2px; background: color-mix(in srgb, var(--dsw-alias-state-idle-primary) 24%, transparent); }
.rl-battery-cell.is-filled { background: var(--rl-diff); }
.rl-battery-nub { width: 3px; height: 9px; margin-left: 2px; border-radius: 0 2px 2px 0; background: var(--dsw-alias-border-l2); }
.rl-difficulty-value { display: inline-flex; align-items: baseline; gap: 1px; color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 660; line-height: 1; font-variant-numeric: tabular-nums; }
.rl-difficulty-denom { color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 520; }
.rl-difficulty-label {
  display: inline-flex; align-items: center; justify-content: center; min-width: 38px; padding: 2px 8px; border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--rl-diff) 15%, transparent);
  border: 1px solid color-mix(in srgb, var(--rl-diff) 24%, transparent);
  font-size: 11.5px; font-weight: 630; line-height: 1.55; white-space: nowrap;
}
.rl-empty-questions { display: flex; align-items: flex-start; gap: 11px; padding: 14px 0 3px; border-top: 1px solid var(--dsw-alias-border-l1); }
.rl-empty-questions-icon {
  width: 32px; height: 32px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 10px;
  color: var(--dsw-alias-label-secondary); background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1);
}
.rl-empty-questions strong { display: block; margin: 0 0 3px; font-size: 13.5px; font-weight: 620; line-height: 1.55; }
.rl-empty-questions p { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.7; }
.rl-passage-head { display: flex; align-items: flex-start; gap: 11px; }
.rl-passage-headmain { flex: 1 1 auto; min-width: 0; }
.rl-passage-title { margin: 0; font-size: 18px; line-height: 1.42; font-weight: 660; letter-spacing: -0.008em; overflow-wrap: anywhere; }
.rl-passage-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin-top: 6px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.rl-passage-hint { opacity: 0.9; }
.rl-passage-gist {
  margin: 14px 0 0; padding: 9px 12px; border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  border-left: 3px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, transparent);
  color: var(--dsw-alias-label-secondary); font-size: 12.8px; line-height: 1.76; overflow-wrap: anywhere;
}
.rl-section { margin-top: 19px; padding-top: 17px; border-top: 1px solid var(--dsw-alias-border-l1); }
.rl-section-title { display: flex; align-items: center; gap: 7px; margin: 0 0 10px; font-size: 13px; line-height: 1.5; font-weight: 660; letter-spacing: 0.008em; }
.rl-section-title svg { flex: 0 0 auto; color: var(--dsw-alias-brand-primary); }
.rl-prose { display: flex; flex-direction: column; gap: 10px; }
.rl-prose p { margin: 0; font-size: 14.5px; line-height: 1.9; overflow-wrap: anywhere; }
.rl-keypoints { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; }
.rl-keypoint-term {
  display: inline-block; max-width: 100%; padding: 1px 7px; border-radius: 6px;
  color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  font-size: 13.2px; line-height: 1.72; font-weight: 600; overflow-wrap: anywhere;
}
.rl-keypoint p { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13.6px; line-height: 1.8; overflow-wrap: anywhere; }
.rl-keyword-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.rl-keyword { display: inline-flex; padding: 3px 9px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; }
.rl-quote-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.rl-quote-button {
  appearance: none; width: 100%; display: flex; align-items: flex-start; gap: 10px; padding: 11px 12px; text-align: left;
  color: var(--dsw-alias-label-primary); background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, transparent);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; font: inherit; cursor: pointer;
  transition: border-color 160ms ease, background 160ms ease;
}
.rl-quote-button:hover, .rl-quote-button.is-active {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 48%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, var(--dsw-alias-bg-layer-2));
}
.rl-quote-button.is-static { cursor: default; opacity: 1; }
.rl-quote-button.is-static:hover {
  border-color: var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, transparent);
}
.rl-quote-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.rl-quote-num {
  width: 22px; height: 22px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 7px;
  color: var(--dsw-alias-label-primary); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 25%, transparent);
  font-size: 11px; font-weight: 650; line-height: 1; font-variant-numeric: tabular-nums;
}
.rl-quote-body { min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.rl-quote-text {
  margin: 0; font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", Georgia, serif;
  font-size: 14px; line-height: 1.8; font-weight: 620; overflow-wrap: anywhere;
}
.rl-quote-note { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.72; overflow-wrap: anywhere; }
.rl-quote-miss { color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-style: italic; line-height: 1.6; overflow-wrap: anywhere; }
.rl-quote-empty { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.7; }
.rl-header-tools { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; }
.rl-memory-button {
  appearance: none; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px;
  color: var(--dsw-alias-label-secondary); background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; font: inherit; font-size: 12px; line-height: 1;
  white-space: nowrap; cursor: pointer; transition: color 160ms ease, border-color 160ms ease, background 160ms ease;
}
.rl-memory-button:hover:not(:disabled) { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
.rl-memory-button.is-active {
  color: var(--dsw-alias-brand-primary); border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.rl-memory-button:disabled { opacity: 0.45; cursor: not-allowed; }
.rl-memory-button:focus-visible, .rl-memory-open:focus-visible, .rl-memory-delete:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.rl-subject-chip {
  display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 999px; white-space: nowrap;
  color: var(--dsw-alias-bg-base); background: var(--dsw-alias-brand-primary);
  font-size: 12px; font-weight: 650; line-height: 1.55;
}
.rl-fillins-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.rl-fillin { display: flex; align-items: flex-start; gap: 10px; padding: 13px 0; border-top: 1px solid var(--dsw-alias-border-l1); }
.rl-fillin:first-child { border-top: none; padding-top: 1px; }
.rl-fillin:last-child { padding-bottom: 1px; }
.rl-fillin-num {
  flex: 0 0 auto; min-width: 24px; height: 24px; display: grid; place-items: center; border-radius: 7px;
  color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  font-size: 11.5px; font-weight: 650; line-height: 1; font-variant-numeric: tabular-nums;
}
.rl-fillin-body { min-width: 0; flex: 1 1 auto; }
.rl-fillin-context { margin: 0; font-size: 13.5px; line-height: 1.78; white-space: pre-wrap; overflow-wrap: anywhere; }
.rl-fillin-answer-row { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 5px 8px; margin-top: 7px; }
.rl-fillin-label { color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 600; line-height: 1.85; }
.rl-fillin-answer {
  display: inline-block; padding: 1px 8px; border-radius: 6px; white-space: pre-wrap; overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary); background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent);
  font-size: 13px; font-weight: 620; line-height: 1.72;
}
.rl-fillin-explain { margin: 5px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.7; }
.rl-memory-view { flex: 1 1 auto; width: min(100%, 920px); margin: 0 auto; padding: 8px 0 22px; display: flex; flex-direction: column; gap: 14px; }
.rl-memory-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px 16px; flex-wrap: wrap; }
.rl-memory-title { margin: 0; font-size: 22px; line-height: 1.35; font-weight: 660; letter-spacing: -0.01em; }
.rl-memory-desc { max-width: 660px; margin: 5px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.7; }
.rl-memory-count { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.6; }
.rl-memory-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; }
.rl-memory-item {
  display: flex; align-items: stretch; gap: 0; overflow: hidden; border-radius: 16px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
}
.rl-memory-open {
  appearance: none; flex: 1 1 auto; min-width: 0; display: flex; align-items: flex-start; gap: 11px;
  padding: 14px 10px 14px 15px; text-align: left; border: none; background: transparent; color: inherit; font: inherit; cursor: pointer;
  transition: background 160ms ease;
}
.rl-memory-open:hover { background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, transparent); }
.rl-memory-open:focus-visible { outline-offset: -2px; }
.rl-memory-icon {
  width: 34px; height: 34px; flex: 0 0 auto; display: grid; place-items: center; border-radius: 10px;
  color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.rl-memory-main { min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; gap: 3px; }
.rl-memory-topline { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; min-width: 0; }
.rl-kind-badge {
  display: inline-flex; padding: 1px 7px; border-radius: 999px; white-space: nowrap;
  color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  font-size: 10.5px; font-weight: 600; line-height: 1.65;
}
.rl-memory-filename { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 550; }
.rl-memory-doc-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; line-height: 1.45; font-weight: 650; }
.rl-memory-overview {
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.65;
}
.rl-memory-meta { color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.6; overflow-wrap: anywhere; }
.rl-memory-delete {
  appearance: none; flex: 0 0 auto; width: 44px; border: none; border-left: 1px solid var(--dsw-alias-border-l1);
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; display: grid; place-items: center;
  transition: color 160ms ease, background 160ms ease;
}
.rl-memory-delete:hover { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); }
.rl-memory-empty {
  display: flex; flex-direction: column; align-items: center; text-align: center; padding: 54px 24px; border-radius: 22px;
  border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1);
}
.rl-memory-empty-icon {
  width: 62px; height: 62px; display: grid; place-items: center; margin-bottom: 15px; border-radius: 20px;
  color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.rl-memory-empty-title { margin: 0; font-size: 19px; line-height: 1.4; font-weight: 650; }
.rl-memory-empty-body { max-width: 460px; margin: 8px 0 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 1.75; }
.rl-footer { margin: 20px 0 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.6; text-align: center; opacity: 0.78; }
.rl-reveal { animation: rl-rise 260ms ease both; }
.rl-sr-only {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
@keyframes rl-spin { to { transform: rotate(360deg); } }
@keyframes rl-slide { 0% { left: -45%; } 100% { left: 105%; } }
@keyframes rl-rise { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
@container rl-shell (max-width: 920px) {
  .rl-grid { grid-template-columns: minmax(0, 1fr); grid-template-areas: "analysis" "original"; }
}
@media (max-width: 820px) {
  .rl-capabilities { display: none; }
}
@media (max-width: 680px) {
  .rl-shell { padding: 20px 16px 38px; }
  .rl-header { margin-bottom: 18px; }
  .rl-brand-mark { width: 42px; height: 42px; border-radius: 13px; }
  .rl-brand-name { font-size: 21px; }
  .rl-brand-tagline { font-size: 12px; }
  .rl-dropzone { min-height: 360px; padding: 36px 18px 28px; border-radius: 22px; }
  .rl-paste-card { padding: 20px 18px 18px; border-radius: 20px; }
  .rl-drop-title { font-size: 25px; }
  .rl-drop-sub { font-size: 13.5px; }
  .rl-state-card { padding: 30px 20px 26px; border-radius: 20px; }
  .rl-summary { padding: 21px 18px 20px; border-radius: 19px; }
  .rl-doc-title { font-size: 25px; }
  .rl-overview { font-size: 14px; }
  .rl-card { padding: 18px 17px 20px; border-radius: 16px; }
  .rl-reading-text { font-size: 16px; line-height: 1.92; }
  .rl-file-details { white-space: normal; }
  .rl-filebar .rl-btn { padding: 0 10px; }
  .rl-header-tools { gap: 0; }
  .rl-memory-button { height: 30px; padding: 0 10px; font-size: 11.5px; }
  .rl-memory-open { padding: 12px 8px 12px 12px; gap: 9px; }
  .rl-memory-delete { width: 40px; }
  .rl-memory-doc-title { font-size: 14px; }
}
@media (max-width: 480px) {
  .rl-question-score, .rl-question-rationale { margin-left: 0; }
  .rl-capabilities { display: none; }
  .rl-drop-actions { gap: 8px; }
  .rl-drop-or { display: none; }
  .rl-filebar { flex-wrap: wrap; }
  .rl-file-info { flex-basis: calc(100% - 48px); }
  .rl-filebar .rl-btn { margin-left: 44px; }
  .rl-header { align-items: center; }
  .rl-brand-tagline { display: none; }
  .rl-memory-button { padding: 0 9px; }
  .rl-memory-icon { width: 30px; height: 30px; border-radius: 9px; }
  .rl-memory-delete { width: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .rl-page *, .rl-page *::before, .rl-page *::after { animation: none !important; transition: none !important; }
}
`;

    function cx(...parts) {
      return parts.filter(Boolean).join(' ');
    }

    function countCharacters(text) {
      return Array.from(text).length;
    }

    function userError(message) {
      const error = new Error(message);
      error.userFacing = true;
      return error;
    }

    function icon(name, size = 18) {
      const svg = (children) => h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
      }, ...children);
      switch (name) {
        case 'bookspark':
          return svg([
            h('rect', { key: 'a', x: 4.75, y: 3.7, width: 12.5, height: 16.7, rx: 2.5 }),
            h('path', { key: 'b', d: 'M8.1 9h6.1M8.1 12.6h3.9' }),
            h('path', { key: 'c', d: 'M17.8 2.9l.95 2.15 2.15.95-2.15.95-.95 2.15-.95-2.15-2.15-.95 2.15-.95.95-2.15z', fill: 'currentColor', stroke: 'none' }),
          ]);
        case 'upload':
          return svg([
            h('path', { key: 'a', d: 'M12 16V4' }),
            h('path', { key: 'b', d: 'm7 9 5-5 5 5' }),
            h('path', { key: 'c', d: 'M5 20h14' }),
          ]);
        case 'file':
          return svg([
            h('path', { key: 'a', d: 'M7.5 3.5h6.8l3.7 3.7v13.3H7.5z' }),
            h('path', { key: 'b', d: 'M14.2 3.5v3.9h3.8M10 12.2h4.8M10 15.6h4.8' }),
          ]);
        case 'image':
          return svg([
            h('rect', { key: 'a', x: 3.5, y: 4.5, width: 17, height: 15, rx: 2.5 }),
            h('circle', { key: 'b', cx: 8.6, cy: 9.3, r: 1.4 }),
            h('path', { key: 'c', d: 'm5 17 4.8-4.7 3.2 3.1 2.3-2.2 3.7 3.8' }),
          ]);
        case 'refresh':
          return svg([
            h('path', { key: 'a', d: 'M20 11a8 8 0 1 0-2.4 5.7' }),
            h('path', { key: 'b', d: 'M20 4.5V11h-6.5' }),
          ]);
        case 'history':
          return svg([
            h('path', { key: 'a', d: 'M4.5 12a7.5 7.5 0 1 0 2.2-5.3' }),
            h('path', { key: 'b', d: 'M4.5 4.5v4.2h4.2M12 8v4.2l2.8 1.7' }),
          ]);
        case 'trash':
          return svg([
            h('path', { key: 'a', d: 'M5 7h14M9 7V4.5h6V7M7.5 7l.8 12.5h7.4L16.5 7M10 10.5v6M14 10.5v6' }),
          ]);
        case 'x':
          return svg([
            h('path', { key: 'a', d: 'M6 6l12 12M18 6 6 18' }),
          ]);
        case 'alert':
          return svg([
            h('path', { key: 'a', d: 'M12 3.6 21.5 20H2.5z' }),
            h('path', { key: 'b', d: 'M12 9v4.7M12 16.8h.01' }),
          ]);
        case 'language':
          return svg([
            h('path', { key: 'a', d: 'M4 6h10M9 4v2' }),
            h('path', { key: 'b', d: 'M6 6c.8 4 3 6.5 6 8M12 6c-.6 4-2.8 7-7 9' }),
            h('path', { key: 'c', d: 'M14 20l4-10 4 10M15.5 16.5h5' }),
          ]);
        case 'bulb':
          return svg([
            h('path', { key: 'a', d: 'M9 18h6M10 21h4' }),
            h('path', { key: 'b', d: 'M8.2 14.6a6 6 0 1 1 7.6 0c-.6.5-.8 1.3-.8 2.4H9c0-1.1-.2-1.9-.8-2.4z' }),
          ]);
        case 'heart':
          return svg([
            h('path', { key: 'a', d: 'M12 20.5s-7.5-4.4-7.5-10.1A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 3.1c0 5.7-7.5 10.1-7.5 10.1z' }),
          ]);
        case 'quote':
          return svg([
            h('path', { key: 'a', d: 'M10 10.2H6.1A1.1 1.1 0 0 1 5 9.1V7.4A1.4 1.4 0 0 1 6.4 6h2.2A1.4 1.4 0 0 1 10 7.4v4.3c0 3-1.4 5-4 6.1' }),
            h('path', { key: 'b', d: 'M10 10.2H6.1A1.1 1.1 0 0 1 5 9.1V7.4A1.4 1.4 0 0 1 6.4 6h2.2A1.4 1.4 0 0 1 10 7.4v4.3c0 3-1.4 5-4 6.1', transform: 'translate(8 0)' }),
          ]);
        case 'clipboard':
          return svg([
            h('rect', { key: 'a', x: 6, y: 5, width: 12, height: 16, rx: 2 }),
            h('path', { key: 'b', d: 'M9 5V3.5h6V5M9 10h6M9 14h4.5' }),
          ]);
        case 'lock':
          return svg([
            h('rect', { key: 'a', x: 6, y: 11, width: 12, height: 9, rx: 2 }),
            h('path', { key: 'b', d: 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3' }),
          ]);
        case 'inbox':
          return svg([
            h('path', { key: 'a', d: 'M4.5 13.5 7 5.5h10l2.5 8v5H4.5z' }),
            h('path', { key: 'b', d: 'M4.5 13.5h4.1l1.2 2.1h4.4l1.2-2.1h4.1' }),
          ]);
        default:
          return svg([h('circle', { key: 'a', cx: 12, cy: 12, r: 8 })]);
      }
    }

    function ReadingGlyph({ size = 16, active = false }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        'aria-hidden': true,
        focusable: 'false',
      },
      h('rect', { x: 4.7, y: 3.7, width: 12.4, height: 16.7, rx: 2.5, stroke: 'currentColor', strokeWidth: 1.65 }),
      h('path', { d: 'M8.1 9h6.1M8.1 12.5h3.9', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round' }),
      h('path', {
        d: 'M17.8 2.9l.95 2.15 2.15.95-2.15.95-.95 2.15-.95-2.15-2.15-.95 2.15-.95.95-2.15z',
        fill: active ? 'var(--dsw-alias-brand-primary)' : 'currentColor',
        stroke: 'none',
      }));
    }

    function DifficultyMeter({ score, t }) {
      const value = Math.min(5, Math.max(1, Math.round(Number(score) || 0)));
      const levelKey = LEVEL_KEYS[value];
      const tone = value <= 2 ? 'easy' : value === 3 ? 'mid' : 'hard';
      const label = t(levelKey);
      return h('div', {
        className: `rl-difficulty rl-difficulty--${tone}`,
        role: 'img',
        'aria-label': t('difficulty.aria', { score: value, label }),
      },
      h('span', { className: 'rl-battery', 'aria-hidden': true },
        h('span', { className: 'rl-battery-shell' },
          [1, 2, 3, 4, 5].map((index) => h('span', {
            key: index,
            className: cx('rl-battery-cell', index <= value && 'is-filled'),
          }))),
        h('span', { className: 'rl-battery-nub' })),
      h('span', { className: 'rl-difficulty-value' },
        String(value),
        h('span', { className: 'rl-difficulty-denom' }, '/5')),
      h('span', { className: 'rl-difficulty-label' }, label));
    }

    function proseBlocks(text) {
      return String(text || '')
        .split(/\n+/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part, index) => h('p', { key: index }, part));
    }

    function escapeRegExp(text) {
      return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function quoteRegExp(text, flags = 'g') {
      return new RegExp(escapeRegExp(text).replace(/\s+/g, '\\s+'), flags);
    }

    function buildQuoteCatalog(passages, sourceText) {
      const catalog = [];
      const sourceLines = String(sourceText || '').replace(/\r\n?/g, '\n').split('\n');
      passages.forEach((passage, passageIndex) => {
        const sentences = Array.isArray(passage.goldenSentences) ? passage.goldenSentences : [];
        sentences.forEach((sentence) => {
          const text = sentence && typeof sentence.text === 'string' ? sentence.text.trim() : '';
          if (!text || catalog.some((entry) => entry.text === text)) return;
          let locatable = false;
          try {
            const matcher = quoteRegExp(text, '');
            locatable = sourceLines.some((line) => matcher.test(line));
          } catch {
            locatable = false;
          }
          catalog.push({
            key: `q-${catalog.length}`,
            number: catalog.length + 1,
            text,
            note: typeof sentence.note === 'string' ? sentence.note : '',
            passageIndex,
            locatable,
          });
        });
      });
      return catalog;
    }

    function renderedReadingLine(line, matchers, activeQuote, onQuoteHover, t) {
      const ranges = [];
      matchers.forEach(({ quote, regex }) => {
        regex.lastIndex = 0;
        let match;
        while ((match = regex.exec(line)) !== null) {
          if (match[0].length === 0) { regex.lastIndex += 1; continue; }
          ranges.push({ start: match.index, end: match.index + match[0].length, quote });
        }
      });
      ranges.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const accepted = [];
      let lastEnd = 0;
      for (const range of ranges) {
        if (range.start < lastEnd) continue;
        accepted.push(range);
        lastEnd = range.end;
      }
      if (accepted.length === 0) return line;
      const nodes = [];
      let cursor = 0;
      accepted.forEach((range, index) => {
        if (range.start > cursor) nodes.push(line.slice(cursor, range.start));
        nodes.push(h('mark', {
          key: `mark-${index}`,
          className: cx('rl-mark', activeQuote === range.quote.key && 'is-active'),
          'data-rl-quote': range.quote.key,
          title: t('analysis.goldenItem', { index: range.quote.number }),
          onMouseEnter: () => onQuoteHover(range.quote.key),
          onMouseLeave: () => onQuoteHover(null),
        }, line.slice(range.start, range.end), h('sup', { className: 'rl-mark-sup', 'aria-hidden': true }, String(range.quote.number))));
        cursor = range.end;
      });
      if (cursor < line.length) nodes.push(line.slice(cursor));
      return nodes;
    }

    function OriginalCard({ text, catalog, activeQuote, onQuoteHover, t, isImage = false, transcriptionNote = '' }) {
      const matchers = React.useMemo(() => catalog.filter((quote) => quote.locatable).map((quote) => ({
        quote,
        regex: quoteRegExp(quote.text, 'g'),
      })), [catalog]);
      const hasGolden = matchers.length > 0;
      const titleKey = isImage ? 'analysis.originalImage' : 'analysis.original';
      const hintKey = isImage ? 'analysis.originalImageHint' : 'analysis.originalHint';
      return h('section', { className: 'rl-card rl-original-card', 'aria-labelledby': 'rl-original-title' },
        h('div', { className: 'rl-card-head' },
          h('div', null, h('h3', { id: 'rl-original-title', className: 'rl-card-title' }, t(titleKey))),
          hasGolden && h('p', { className: 'rl-card-note' }, icon('quote', 13), t(hintKey))),
        transcriptionNote && h('div', { className: 'rl-transcription-note' },
          h('strong', null, t('analysis.transcriptionNote')),
          h('span', null, transcriptionNote)),
        h('div', { className: 'rl-reading-text' },
          text.split('\n').map((line, index) => {
            if (line.trim() === '') return h('div', { key: index, className: 'rl-para-gap', 'aria-hidden': true });
            return h('p', { key: index }, renderedReadingLine(line, matchers, activeQuote, onQuoteHover, t));
          })));
    }

    function QuestionsCard({ questions, t }) {
      return h('section', { className: 'rl-card rl-questions-card', 'aria-labelledby': 'rl-questions-title' },
        h('div', { className: 'rl-card-head' },
          h('div', null,
            h('h3', { id: 'rl-questions-title', className: 'rl-card-title' }, t('questions.title')),
            h('p', { className: 'rl-card-desc' }, t('questions.legend'))),
          h('span', { className: 'rl-count-badge' }, t('questions.count', { count: questions.length }))),
        questions.length === 0
          ? h('div', { className: 'rl-empty-questions' },
            h('span', { className: 'rl-empty-questions-icon' }, icon('inbox', 17)),
            h('div', null,
              h('strong', null, t('questions.emptyTitle')),
              h('p', null, t('questions.emptyBody'))))
          : h('ol', { className: 'rl-question-list' },
            questions.map((question, index) => h('li', { key: index, className: 'rl-question' },
              h('div', { className: 'rl-question-head' },
                h('span', { className: 'rl-question-num', 'aria-hidden': true }, String(index + 1)),
                h('p', { className: 'rl-question-stem' }, question.stem)),
              h('div', { className: 'rl-question-score' }, h(DifficultyMeter, { score: question.difficulty, t })),
              h('p', { className: 'rl-question-rationale' },
                h('strong', null, t('questions.rationale')),
                question.rationale || t('questions.noRationale'))
            ))));
    }

    function FillInsCard({ fillIns, t }) {
      if (!Array.isArray(fillIns) || fillIns.length === 0) return null;
      return h('section', { className: 'rl-card rl-fillins-card', 'aria-labelledby': 'rl-fillins-title' },
        h('div', { className: 'rl-card-head' },
          h('div', null,
            h('h3', { id: 'rl-fillins-title', className: 'rl-card-title' }, t('fillIns.title')),
            h('p', { className: 'rl-card-desc' }, t('fillIns.note'))),
          h('span', { className: 'rl-count-badge' }, t('fillIns.count', { count: fillIns.length }))),
        h('ol', { className: 'rl-fillins-list' },
          fillIns.map((item, index) => h('li', { key: index, className: 'rl-fillin' },
            h('span', { className: 'rl-fillin-num', 'aria-hidden': true }, String(index + 1)),
            h('div', { className: 'rl-fillin-body' },
              item.context && h('p', { className: 'rl-fillin-context' }, item.context),
              h('div', { className: 'rl-fillin-answer-row' },
                h('span', { className: 'rl-fillin-label' }, t('fillIns.answerLabel')),
                h('span', { className: 'rl-fillin-answer' }, item.answer)),
              item.explanation && h('p', { className: 'rl-fillin-explain' }, item.explanation))))));
    }

    function MemoryView({ records, t, onOpen, onDelete, onClose }) {
      return h('div', { className: 'rl-memory-view rl-reveal' },
        h('div', { className: 'rl-memory-head' },
          h('div', null,
            h('h2', { className: 'rl-memory-title' }, t('memory.title')),
            h('p', { className: 'rl-memory-desc' }, t('memory.desc'))),
          h('button', { type: 'button', className: 'rl-btn rl-btn--ghost', onClick: onClose },
            icon('x', 15), t('memory.back'))),
        records.length === 0
          ? h('div', { className: 'rl-memory-empty' },
            h('div', { className: 'rl-memory-empty-icon' }, icon('history', 28)),
            h('h3', { className: 'rl-memory-empty-title' }, t('memory.emptyTitle')),
            h('p', { className: 'rl-memory-empty-body' }, t('memory.emptyBody')))
          : h(React.Fragment, null,
            h('div', { className: 'rl-memory-count' }, t('memory.countLabel', { count: records.length })),
            h('ul', { className: 'rl-memory-list' },
              records.map((record) => {
                const questions = Array.isArray(record.result.questions) ? record.result.questions : [];
                const kindLabel = record.kind === 'word'
                  ? t('file.wordTag')
                  : record.kind === 'image' ? t('file.imageTag') : t('file.textTag');
                let when = '';
                try {
                  when = new Date(record.createdAt).toLocaleString();
                } catch {
                  when = '';
                }
                const meta = t('memory.meta', {
                  time: when,
                  chars: (record.chars || 0).toLocaleString(),
                  questions: questions.length,
                });
                return h('li', { key: record.id, className: 'rl-memory-item' },
                  h('button', { type: 'button', className: 'rl-memory-open', onClick: () => onOpen(record.id) },
                    h('span', { className: 'rl-memory-icon' }, icon(record.kind === 'image' ? 'image' : 'file', 18)),
                    h('span', { className: 'rl-memory-main' },
                      h('span', { className: 'rl-memory-topline' },
                        h('span', { className: 'rl-kind-badge' }, kindLabel),
                        h('strong', { className: 'rl-memory-filename' }, record.fileName || t('analysis.untitled'))),
                      h('span', { className: 'rl-memory-doc-title' }, record.result.documentTitle || t('analysis.untitled')),
                      record.result.overview && h('span', { className: 'rl-memory-overview' }, record.result.overview),
                      h('span', { className: 'rl-memory-meta' }, meta))),
                  h('button', {
                    type: 'button',
                    className: 'rl-memory-delete',
                    title: t('memory.delete', { name: record.fileName }),
                    'aria-label': t('memory.delete', { name: record.fileName }),
                    onClick: () => onDelete(record.id),
                  }, icon('trash', 16)));
              }))));
    }

    function PassageCard({ passage, index, count, quotes, activeQuote, onQuoteHover, onQuoteFocus, t }) {
      const genre = passage.genre;
      const genreLabel = t(GENRE_KEYS[genre] || 'genre.modern');
      const hintLabel = t(HINT_KEYS[genre] || HINT_KEYS['现代文']);
      const translating = TRANSLATION_GENRES.has(genre);
      const sectionTitle = (iconName, label) => h('h4', { className: 'rl-section-title' }, icon(iconName, 15), label);
      const goldenSection = h('section', { className: 'rl-section' },
        sectionTitle('quote', t('analysis.golden')),
        quotes.length === 0
          ? h('p', { className: 'rl-quote-empty' }, t('analysis.noGolden'))
          : h('ol', { className: 'rl-quote-list' },
            quotes.map((quote) => h('li', { key: quote.key },
              h('button', {
                type: 'button',
                disabled: !quote.locatable,
                className: cx('rl-quote-button', activeQuote === quote.key && 'is-active', !quote.locatable && 'is-static'),
                title: quote.locatable ? t('analysis.locate') : t('analysis.locateFailed'),
                onClick: quote.locatable ? () => onQuoteFocus(quote.key) : undefined,
                onMouseEnter: quote.locatable ? () => onQuoteHover(quote.key) : undefined,
                onMouseLeave: quote.locatable ? () => onQuoteHover(null) : undefined,
                onFocus: quote.locatable ? () => onQuoteHover(quote.key) : undefined,
                onBlur: quote.locatable ? () => onQuoteHover(null) : undefined,
              },
              h('span', { className: 'rl-quote-num', 'aria-hidden': true }, String(quote.number)),
              h('span', { className: 'rl-quote-body' },
                h('span', { className: 'rl-quote-text' }, `“${quote.text}”`),
                quote.note && h('span', { className: 'rl-quote-note' }, quote.note),
                !quote.locatable && h('span', { className: 'rl-quote-miss' }, t('analysis.locateFailed'))))))));
      const sections = translating
        ? [
          h('section', { className: 'rl-section' },
            sectionTitle('language', t('analysis.translation')),
            h('div', { className: 'rl-prose' }, proseBlocks(passage.translation))),
          Array.isArray(passage.keyPoints) && passage.keyPoints.length > 0 && h('section', { className: 'rl-section' },
            sectionTitle('bulb', t('analysis.keyPoints')),
            h('ul', { className: 'rl-keypoints' }, passage.keyPoints.map((point, pointIndex) => h('li', { key: pointIndex, className: 'rl-keypoint' },
              point.point && h('div', { className: 'rl-keypoint-term' }, point.point),
              point.explanation && h('p', null, point.explanation))))),
          goldenSection,
        ]
        : [
          h('section', { className: 'rl-section' },
            sectionTitle('heart', t('analysis.emotion')),
            h('div', { className: 'rl-prose' }, proseBlocks(passage.emotionalAnalysis)),
            Array.isArray(passage.emotionKeywords) && passage.emotionKeywords.length > 0 && h('div', { className: 'rl-keyword-row' },
              passage.emotionKeywords.map((keyword, keywordIndex) => h('span', { key: keywordIndex, className: 'rl-keyword' }, keyword)))),
          goldenSection,
        ];
      return h('article', { className: 'rl-card rl-passage-card' },
        h('div', { className: 'rl-passage-head' },
          count > 1 && h('span', { className: 'rl-passage-index', 'aria-hidden': true }, String(index + 1).padStart(2, '0')),
          h('div', { className: 'rl-passage-headmain' },
            h('h3', { className: 'rl-passage-title' }, passage.title || t('analysis.passageFallback', { index: index + 1 })),
            h('div', { className: 'rl-passage-meta' },
              h('span', { className: 'rl-genre-chip' }, genreLabel),
              h('span', { className: 'rl-passage-hint' }, hintLabel)))),
        passage.gist && h('p', { className: 'rl-passage-gist' }, passage.gist),
        ...sections);
    }

    function ResultView({ state, t, rootRef, onReset }) {
      const result = state.result || { subject: '其他', documentTitle: '', overview: '', fillIns: [], passages: [], questions: [] };
      const passages = Array.isArray(result.passages) ? result.passages : [];
      const questions = Array.isArray(result.questions) ? result.questions : [];
      const fillIns = Array.isArray(result.fillIns) ? result.fillIns : [];
      const average = questions.length > 0
        ? (questions.reduce((sum, item) => sum + (Number(item.difficulty) || 0), 0) / questions.length).toFixed(1)
        : null;
      const isImage = state.kind === 'image';
      const declaredSubject = typeof result.subject === 'string' && SUBJECT_KEYS[result.subject] ? result.subject : '';
      const subject = declaredSubject
        || (passages.some((passage) => passage.genre === '英语短文') ? '英语' : passages.length > 0 ? '语文' : '其他');
      const subjectLabel = t(SUBJECT_KEYS[subject] || 'subject.其他');
      const languageSubject = LANGUAGE_SUBJECTS.has(subject);
      const originalText = state.text || result.transcribedText || '';
      const catalog = React.useMemo(() => buildQuoteCatalog(passages, originalText), [result, originalText]);
      const [activeQuote, setActiveQuote] = React.useState(null);

      const focusQuote = (key) => {
        setActiveQuote(key);
        const root = rootRef.current;
        const target = root ? root.querySelector(`[data-rl-quote="${key}"]`) : null;
        if (target && typeof target.scrollIntoView === 'function') {
          const reduce = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        }
      };

      const totalSeconds = Math.max(1, Math.round((state.elapsedMs || 0) / 1000));
      const modelLabel = state.meta && state.meta.model ? state.meta.model : 'AI';
      const detailParts = [
        state.kind === 'word' ? t('file.wordTag') : isImage ? t('file.imageTag') : null,
        t('file.chars', { chars: (state.chars || 0).toLocaleString() }),
        t('summary.elapsed', { seconds: totalSeconds }),
        t('model.poweredBy', { model: modelLabel }),
      ].filter(Boolean);
      const uniqueGenres = Array.from(new Set(passages.map((passage) => passage.genre)));
      const documentTitle = (!result.documentTitle || result.documentTitle === '未命名文档')
        ? (state.fileName || t('analysis.untitled'))
        : result.documentTitle;
      const summaryMeta = [];
      if (languageSubject) summaryMeta.push(t('summary.passages', { count: passages.length }));
      summaryMeta.push(questions.length > 0
        ? t('summary.questions', { count: questions.length })
        : t('summary.noQuestions'));
      if (fillIns.length > 0) summaryMeta.push(t('summary.fillIns', { count: fillIns.length }));
      if (average !== null) summaryMeta.push(t('difficulty.average', { score: average }));
      if (!languageSubject) summaryMeta.push(t('summary.nonLanguageNote'));

      return h('div', { className: 'rl-result rl-reveal' },
        h('span', { className: 'rl-sr-only', role: 'status', 'aria-live': 'polite' }, t('summary.completed')),
        h('div', { className: 'rl-filebar' },
          h('span', { className: 'rl-file-glyph' }, icon(isImage ? 'image' : 'file', 18)),
          h('div', { className: 'rl-file-info' },
            h('span', { className: 'rl-file-name', title: state.fileName }, state.fileName || t('paste.fileName')),
            h('span', { className: 'rl-file-details', title: detailParts.join(' · ') }, detailParts.join(' · '))),
          h('button', { type: 'button', className: 'rl-btn rl-btn--ghost', onClick: onReset }, icon('refresh', 15), t('action.chooseOther'))),
        h('section', { className: 'rl-summary', 'aria-labelledby': 'rl-doc-title' },
          h('div', { className: 'rl-summary-top' },
            h('span', { className: 'rl-eyebrow rl-eyebrow--accent' },
              h('span', { className: 'rl-eyebrow-dot', 'aria-hidden': true }),
              t('summary.completed')),
            h('div', { className: 'rl-chip-row' },
              h('span', { className: 'rl-subject-chip' }, t('subject.badge', { subject: subjectLabel })),
              uniqueGenres.map((genre, index) => h('span', { key: index, className: 'rl-genre-chip' }, t(GENRE_KEYS[genre] || 'genre.modern'))))),
          h('h2', { id: 'rl-doc-title', className: 'rl-doc-title' }, documentTitle),
          result.overview && h('p', { className: 'rl-overview' }, result.overview),
          h('div', { className: 'rl-summary-meta' },
            summaryMeta.map((text, index) => h(React.Fragment, { key: index },
              index > 0 && h('span', { className: 'rl-meta-dot', 'aria-hidden': true }, '·'),
              h('span', null, text))))),
        h('div', { className: 'rl-grid' },
          h('div', { className: 'rl-analysis-col' },
            h(FillInsCard, { fillIns, t }),
            h(QuestionsCard, { questions, t }),
            passages.map((passage, index) => h(PassageCard, {
              key: index,
              passage,
              index,
              count: passages.length,
              quotes: catalog.filter((entry) => entry.passageIndex === index),
              activeQuote,
              onQuoteHover: setActiveQuote,
              onQuoteFocus: focusQuote,
              t,
            }))),
          h('div', { className: 'rl-original-col' },
            h(OriginalCard, {
              text: originalText,
              catalog,
              activeQuote,
              onQuoteHover: setActiveQuote,
              t,
              isImage,
              transcriptionNote: result.transcriptionNote || '',
            }))),
        h('p', { className: 'rl-footer' }, t('footer.disclaimer')));
    }

    function BrandHeader({ t, memoryCount, memoryOpen, memoryDisabled, onOpenMemory }) {
      return h('header', { className: 'rl-header' },
        h('div', { className: 'rl-brand' },
          h('div', { className: 'rl-brand-mark' }, icon('bookspark', 26)),
          h('div', { className: 'rl-brand-copy' },
            h('h1', { className: 'rl-brand-name' }, t('brand.name')),
            h('p', { className: 'rl-brand-tagline' }, t('brand.tagline')))),
        h('div', { className: 'rl-header-tools' },
          h('span', { className: 'rl-capabilities' }, t('brand.capabilities')),
          h('button', {
            type: 'button',
            className: cx('rl-memory-button', memoryOpen && 'is-active'),
            onClick: onOpenMemory,
            disabled: memoryDisabled,
            'aria-pressed': memoryOpen || undefined,
          }, icon('history', 14), t('memory.button', { count: memoryCount }))));
    }

    function useLocaleTick(ctx) {
      const [, setTick] = React.useState(0);
      React.useEffect(() => ctx.locale.subscribe(() => setTick((value) => value + 1)), [ctx]);
    }

    function decodeDocument(bytes) {
      if (bytes.length >= 3 && bytes[0] === 0xEF && bytes[1] === 0xBB && bytes[2] === 0xBF) {
        return new TextDecoder('utf-8').decode(bytes.subarray(3));
      }
      if (bytes.length >= 2 && bytes[0] === 0xFF && bytes[1] === 0xFE) {
        return new TextDecoder('utf-16le').decode(bytes.subarray(2));
      }
      if (bytes.length >= 2 && bytes[0] === 0xFE && bytes[1] === 0xFF) {
        return new TextDecoder('utf-16be').decode(bytes.subarray(2));
      }
      try {
        return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      } catch {
        try {
          return new TextDecoder('gb18030').decode(bytes);
        } catch {
          return new TextDecoder('utf-8').decode(bytes);
        }
      }
    }

    function bytesToBase64(bytes) {
      const chunkSize = 0x8000;
      let binary = '';
      for (let offset = 0; offset < bytes.length; offset += chunkSize) {
        binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + chunkSize));
      }
      return window.btoa(binary);
    }

    function classifyDroppedFile(file, t) {
      const name = file && typeof file.name === 'string' ? file.name : '';
      const lower = name.toLowerCase();
      const extension = /\.([a-z0-9]+)$/.exec(lower)?.[1] ?? '';
      const type = (file && typeof file.type === 'string' ? file.type : '').toLowerCase();
      if (extension === 'doc') throw userError(t('error.legacyDoc'));
      if (extension === 'docx' || type === WORD_MIME) return { kind: 'word', mediaType: WORD_MIME };
      const imageType = IMAGE_TYPE_BY_MIME[type] || IMAGE_MEDIA_TYPES[extension];
      if (imageType) return { kind: 'image', mediaType: imageType };
      const textExtension = /\.(txt|md|markdown|text)$/i.test(lower);
      const textType = type === 'text/plain' || type === 'text/markdown';
      if (textExtension || textType) return { kind: 'text', mediaType: type || 'text/plain' };
      throw userError(t('error.unsupported', { name: name || '—' }));
    }

    function zipUint16(view, offset) {
      return view.getUint16(offset, true);
    }

    function zipUint32(view, offset) {
      return view.getUint32(offset, true);
    }

    async function extractZipEntry(bytes, targetName) {
      if (bytes.length < 22 || typeof DecompressionStream === 'undefined') throw new Error('zip unavailable');
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      let eocd = -1;
      const earliest = Math.max(0, bytes.length - 22 - 0xFFFF);
      for (let offset = bytes.length - 22; offset >= earliest; offset -= 1) {
        if (zipUint32(view, offset) === 0x06054b50) { eocd = offset; break; }
      }
      if (eocd < 0) throw new Error('zip end record missing');
      const diskNumber = zipUint16(view, eocd + 4);
      const directoryDisk = zipUint16(view, eocd + 6);
      const entryCount = zipUint16(view, eocd + 10);
      const directorySize = zipUint32(view, eocd + 12);
      const directoryOffset = zipUint32(view, eocd + 16);
      if (diskNumber !== 0 || directoryDisk !== 0) throw new Error('multi-disk zip');
      if (entryCount === 0xFFFF || directorySize === 0xFFFFFFFF || directoryOffset === 0xFFFFFFFF) {
        throw new Error('zip64 unsupported');
      }
      let offset = directoryOffset;
      let found = null;
      for (let index = 0; index < entryCount; index += 1) {
        if (offset + 46 > bytes.length || zipUint32(view, offset) !== 0x02014b50) throw new Error('bad directory entry');
        const flags = zipUint16(view, offset + 8);
        const method = zipUint16(view, offset + 10);
        const compressedSize = zipUint32(view, offset + 20);
        const uncompressedSize = zipUint32(view, offset + 24);
        const nameLength = zipUint16(view, offset + 28);
        const extraLength = zipUint16(view, offset + 30);
        const commentLength = zipUint16(view, offset + 32);
        const localOffset = zipUint32(view, offset + 42);
        const nameEnd = offset + 46 + nameLength;
        if (nameEnd > bytes.length) throw new Error('bad entry name');
        const name = new TextDecoder('utf-8').decode(bytes.subarray(offset + 46, nameEnd));
        if (name === targetName) {
          found = { flags, method, compressedSize, uncompressedSize, localOffset };
          break;
        }
        offset = nameEnd + extraLength + commentLength;
      }
      if (!found) return null;
      if (found.flags & 0x1) throw new Error('encrypted zip entry');
      if (found.compressedSize === 0xFFFFFFFF || found.uncompressedSize === 0xFFFFFFFF) throw new Error('zip64 unsupported');
      if (found.uncompressedSize > MAX_DOCX_XML_BYTES) throw new Error('document xml too large');
      if (found.localOffset + 30 > bytes.length || zipUint32(view, found.localOffset) !== 0x04034b50) {
        throw new Error('bad local header');
      }
      const localNameLength = zipUint16(view, found.localOffset + 26);
      const localExtraLength = zipUint16(view, found.localOffset + 28);
      const dataStart = found.localOffset + 30 + localNameLength + localExtraLength;
      const dataEnd = dataStart + found.compressedSize;
      if (dataEnd > bytes.length) throw new Error('truncated zip entry');
      const compressed = bytes.subarray(dataStart, dataEnd);
      if (found.method === 0) return compressed;
      if (found.method !== 8) throw new Error('unsupported zip method');
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      const inflated = new Uint8Array(await new Response(stream).arrayBuffer());
      if (inflated.length > MAX_DOCX_XML_BYTES) throw new Error('document xml too large');
      return inflated;
    }

    function docxParagraphText(node) {
      if (!node || (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11)) return '';
      const localName = node.localName || node.nodeName || '';
      if (localName === 't') return node.textContent || '';
      if (localName === 'tab') return '\t';
      if (localName === 'br' || localName === 'cr') return '\n';
      if (localName === 'noBreakHyphen') return '-';
      if (localName === 'instrText' || localName === 'delText' || localName === 'pPr' || localName === 'rPr') return '';
      let text = '';
      for (const child of node.childNodes) text += docxParagraphText(child);
      return text;
    }

    async function extractDocxText(bytes, t) {
      let documentXml;
      try {
        documentXml = await extractZipEntry(bytes, 'word/document.xml');
      } catch (error) {
        throw userError(t('error.badDocx'));
      }
      if (!documentXml) throw userError(t('error.badDocx'));
      let xml;
      try {
        xml = new TextDecoder('utf-8').decode(documentXml);
      } catch (error) {
        throw userError(t('error.badDocx'));
      }
      let document;
      try {
        document = new DOMParser().parseFromString(xml, 'application/xml');
      } catch (error) {
        throw userError(t('error.badDocx'));
      }
      if (!document || document.getElementsByTagName('parsererror').length > 0) {
        throw userError(t('error.badDocx'));
      }
      const wordNamespace = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
      let paragraphs = document.getElementsByTagNameNS(wordNamespace, 'p');
      if (paragraphs.length === 0) paragraphs = document.getElementsByTagName('w:p');
      const parts = [];
      for (const paragraph of paragraphs) parts.push(docxParagraphText(paragraph));
      const text = parts.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      if (!text) throw userError(t('error.docxEmpty'));
      return text;
    }

    async function parseAnalysisResponse(response, t) {
      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      if (!response.ok || !payload || payload.ok !== true || !payload.result) {
        const code = payload && typeof payload.code === 'string' ? payload.code : '';
        let message = code && SERVER_ERROR_KEYS[code] ? t(SERVER_ERROR_KEYS[code]) : '';
        if (!message) message = (response.status === 401 || response.status === 403) ? t('error.auth') : t('error.badResponse');
        const error = new Error(message);
        error.retryable = payload && payload.retryable === false ? false : true;
        throw error;
      }
      return payload;
    }

    function isMemoryRecord(record) {
      return Boolean(
        record
        && typeof record.id === 'string'
        && typeof record.fileName === 'string'
        && (record.kind === 'text' || record.kind === 'word' || record.kind === 'image')
        && typeof record.text === 'string'
        && record.result
        && typeof record.result === 'object'
        && Array.isArray(record.result.passages)
        && Array.isArray(record.result.questions),
      );
    }

    function loadMemoryRecords() {
      try {
        const raw = window.localStorage.getItem(MEMORY_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(isMemoryRecord).slice(0, MAX_MEMORY_RECORDS);
      } catch {
        return [];
      }
    }

    function saveMemoryRecords(records) {
      const compact = records.slice(0, MAX_MEMORY_RECORDS);
      try {
        window.localStorage.setItem(MEMORY_KEY, JSON.stringify(compact));
        return compact;
      } catch {
        // If the browser quota is tight, keep the newest ten rather than losing
        // the whole history. A final failure still leaves the in-memory list.
        const trimmed = compact.slice(0, Math.min(10, compact.length));
        try {
          window.localStorage.setItem(MEMORY_KEY, JSON.stringify(trimmed));
          return trimmed;
        } catch {
          return compact;
        }
      }
    }

    function ReadingLensPanel({ ctx, t }) {
      useLocaleTick(ctx);
      const [state, setState] = React.useState({ phase: 'idle' });
      const [dragActive, setDragActive] = React.useState(false);
      const [pasteOpen, setPasteOpen] = React.useState(false);
      const [pasteText, setPasteText] = React.useState('');
      const [elapsed, setElapsed] = React.useState(0);
      const [memory, setMemory] = React.useState(() => loadMemoryRecords());
      const [memoryOpen, setMemoryOpen] = React.useState(false);

      const inputRef = React.useRef(null);
      const rootRef = React.useRef(null);
      const abortRef = React.useRef(null);
      const runIdRef = React.useRef(0);
      const lastInputRef = React.useRef(null);
      const dragDepthRef = React.useRef(0);

      React.useEffect(() => {
        if (state.phase !== 'analyzing') return undefined;
        setElapsed(0);
        const tick = () => setElapsed(Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000)));
        tick();
        const timer = window.setInterval(tick, 1000);
        return () => window.clearInterval(timer);
      }, [state.phase, state.startedAt]);

      React.useEffect(() => {
        if (rootRef.current) rootRef.current.scrollTop = 0;
      }, [state.phase]);

      React.useEffect(() => () => {
        runIdRef.current += 1;
        if (abortRef.current) abortRef.current.abort();
      }, []);

      const reset = () => {
        runIdRef.current += 1;
        if (abortRef.current) abortRef.current.abort();
        abortRef.current = null;
        lastInputRef.current = null;
        dragDepthRef.current = 0;
        setDragActive(false);
        setPasteOpen(false);
        setPasteText('');
        setMemoryOpen(false);
        setElapsed(0);
        setState({ phase: 'idle' });
        if (inputRef.current) inputRef.current.value = '';
      };

      const cancel = () => {
        runIdRef.current += 1;
        if (abortRef.current) abortRef.current.abort();
        abortRef.current = null;
        setState({ phase: 'idle' });
      };

      function addMemory(entry) {
        const now = Date.now();
        const record = {
          id: `mem-${now}-${Math.random().toString(36).slice(2, 8)}`,
          createdAt: now,
          ...entry,
        };
        setMemory((previous) => saveMemoryRecords([record, ...previous.filter((item) => item.id !== record.id)]));
      }

      function openMemory() {
        if (state.phase === 'analyzing') return;
        setPasteOpen(false);
        setDragActive(false);
        dragDepthRef.current = 0;
        setState({ phase: 'idle' });
        setMemoryOpen(true);
      }

      function openMemoryRecord(id) {
        const record = memory.find((item) => item.id === id);
        if (!record) return;
        runIdRef.current += 1;
        if (abortRef.current) abortRef.current.abort();
        abortRef.current = null;
        lastInputRef.current = null;
        setMemoryOpen(false);
        setState({
          phase: 'done',
          kind: record.kind,
          fileName: record.fileName,
          fileSize: record.fileSize || 0,
          chars: record.chars || 0,
          text: record.text || '',
          result: record.result,
          meta: record.meta || {},
          elapsedMs: record.elapsedMs || 0,
        });
        window.setTimeout(() => { if (rootRef.current) rootRef.current.scrollTop = 0; }, 0);
      }

      function removeMemory(id) {
        setMemory((previous) => saveMemoryRecords(previous.filter((item) => item.id !== id)));
      }

      async function startAnalysis(rawText, meta) {
        const cleanText = String(rawText || '').replace(/\r\n?/g, '\n');
        const chars = countCharacters(cleanText);
        const displayName = (meta && meta.fileName) || t('paste.fileName');
        const kind = meta && meta.kind === 'word' ? 'word' : 'text';
        if (!cleanText.trim()) {
          setState({ phase: 'error', kind, fileName: displayName, chars: 0, error: t('error.emptyText'), retryable: false, elapsedMs: 0 });
          return;
        }
        if (chars > MAX_INPUT_CHARS) {
          setState({
            phase: 'error',
            kind,
            fileName: displayName,
            chars,
            error: t('error.tooLong', { count: chars.toLocaleString(), limit: MAX_INPUT_CHARS.toLocaleString() }),
            retryable: false,
            elapsedMs: 0,
          });
          return;
        }
        const runId = ++runIdRef.current;
        if (abortRef.current) abortRef.current.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        lastInputRef.current = {
          kind: 'text',
          text: cleanText,
          meta: { fileName: displayName, fileSize: (meta && meta.fileSize) || 0, kind },
        };
        const startedAt = Date.now();
        setState({ phase: 'analyzing', kind, fileName: displayName, fileSize: (meta && meta.fileSize) || 0, chars, startedAt });
        try {
          const response = await window.fetch(ANALYZE_PATH, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: cleanText, filename: displayName }),
            signal: controller.signal,
          });
          const payload = await parseAnalysisResponse(response, t);
          if (runId !== runIdRef.current) return;
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          addMemory({
            kind,
            fileName: displayName,
            fileSize: (meta && meta.fileSize) || 0,
            chars,
            text: cleanText,
            result: payload.result,
            meta: payload.meta || {},
            elapsedMs,
          });
          setState({
            phase: 'done',
            kind,
            fileName: displayName,
            fileSize: (meta && meta.fileSize) || 0,
            chars,
            text: cleanText,
            result: payload.result,
            meta: payload.meta || {},
            elapsedMs,
          });
        } catch (error) {
          if (runId !== runIdRef.current) return;
          if (error && error.name === 'AbortError') return;
          let message = error && error.message ? error.message : '';
          let retryable = !(error && error.retryable === false);
          if (error && error.name === 'TypeError') {
            message = t('error.network');
            retryable = true;
          }
          if (!message) message = t('error.network');
          setState({
            phase: 'error',
            kind,
            fileName: displayName,
            fileSize: (meta && meta.fileSize) || 0,
            chars,
            error: message,
            retryable,
            elapsedMs: Math.max(0, Date.now() - startedAt),
          });
        }
      }

      async function startImageAnalysis(dataBase64, meta) {
        const displayName = (meta && meta.fileName) || 'image';
        const mediaType = meta && meta.mediaType;
        if (!dataBase64 || !mediaType) {
          setState({ phase: 'error', kind: 'image', fileName: displayName, chars: 0, error: t('error.imageRead'), retryable: false, elapsedMs: 0 });
          return;
        }
        const runId = ++runIdRef.current;
        if (abortRef.current) abortRef.current.abort();
        const controller = new AbortController();
        abortRef.current = controller;
        const inputMeta = {
          fileName: displayName,
          fileSize: (meta && meta.fileSize) || 0,
          mediaType,
        };
        lastInputRef.current = { kind: 'image', dataBase64, meta: inputMeta };
        const startedAt = Date.now();
        setState({ phase: 'analyzing', kind: 'image', fileName: displayName, fileSize: inputMeta.fileSize, chars: 0, startedAt });
        try {
          const response = await window.fetch(ANALYZE_PATH, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              kind: 'image',
              filename: displayName,
              image: { data: dataBase64, mediaType },
            }),
            signal: controller.signal,
          });
          const payload = await parseAnalysisResponse(response, t);
          if (runId !== runIdRef.current) return;
          const transcription = payload.result && typeof payload.result.transcribedText === 'string'
            ? payload.result.transcribedText
            : '';
          const chars = payload.meta && Number.isFinite(payload.meta.inputChars)
            ? payload.meta.inputChars
            : countCharacters(transcription);
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          addMemory({
            kind: 'image',
            fileName: displayName,
            fileSize: inputMeta.fileSize,
            chars,
            text: transcription,
            result: payload.result,
            meta: payload.meta || {},
            elapsedMs,
          });
          setState({
            phase: 'done',
            kind: 'image',
            fileName: displayName,
            fileSize: inputMeta.fileSize,
            chars,
            text: transcription,
            result: payload.result,
            meta: payload.meta || {},
            elapsedMs,
          });
        } catch (error) {
          if (runId !== runIdRef.current) return;
          if (error && error.name === 'AbortError') return;
          let message = error && error.message ? error.message : '';
          let retryable = !(error && error.retryable === false);
          if (error && error.name === 'TypeError') {
            message = t('error.network');
            retryable = true;
          }
          if (!message) message = t('error.network');
          setState({
            phase: 'error',
            kind: 'image',
            fileName: displayName,
            fileSize: inputMeta.fileSize,
            chars: 0,
            error: message,
            retryable,
            elapsedMs: Math.max(0, Date.now() - startedAt),
          });
        }
      }

      async function acceptFiles(fileList) {
        const files = Array.from(fileList || []);
        if (files.length === 0) return;
        const file = files[0];
        let kind = 'text';
        try {
          const classified = classifyDroppedFile(file, t);
          kind = classified.kind;
          if (file.size === 0) throw userError(t('error.emptyFile'));
          if (kind === 'text' && file.size > MAX_TEXT_FILE_BYTES) throw userError(t('error.tooBigText'));
          if (kind === 'word' && file.size > MAX_WORD_FILE_BYTES) throw userError(t('error.tooBigWord'));
          if (kind === 'image' && file.size > MAX_IMAGE_BYTES) throw userError(t('error.tooBigImage'));

          let buffer;
          try {
            buffer = await file.arrayBuffer();
          } catch {
            throw userError(t(kind === 'image' ? 'error.imageRead' : 'error.readFailed'));
          }
          const bytes = new Uint8Array(buffer);
          if (kind === 'image') {
            if (bytes.length === 0) throw userError(t('error.emptyFile'));
            await startImageAnalysis(bytesToBase64(bytes), {
              fileName: file.name,
              fileSize: file.size,
              mediaType: classified.mediaType,
            });
            return;
          }

          let text;
          if (kind === 'word') {
            text = await extractDocxText(bytes, t);
          } else {
            try {
              text = decodeDocument(bytes).replace(/^\uFEFF/, '');
            } catch {
              throw userError(t('error.readFailed'));
            }
          }
          const clean = text.replace(/\r\n?/g, '\n');
          if (!clean.trim()) throw userError(t(kind === 'word' ? 'error.docxEmpty' : 'error.emptyText'));
          const chars = countCharacters(clean);
          if (chars > MAX_INPUT_CHARS) {
            throw userError(t('error.tooLong', { count: chars.toLocaleString(), limit: MAX_INPUT_CHARS.toLocaleString() }));
          }
          await startAnalysis(clean, { fileName: file.name, fileSize: file.size, kind });
        } catch (error) {
          if (error && error.name === 'AbortError') return;
          const message = error && error.userFacing
            ? error.message
            : t(kind === 'word' ? 'error.badDocx' : kind === 'image' ? 'error.imageRead' : 'error.readFailed');
          runIdRef.current += 1;
          if (abortRef.current) abortRef.current.abort();
          abortRef.current = null;
          setState({
            phase: 'error',
            kind,
            fileName: file && file.name ? file.name : '',
            fileSize: file && file.size ? file.size : 0,
            chars: 0,
            error: message,
            retryable: false,
            elapsedMs: 0,
          });
        }
      }

      function retry() {
        const last = lastInputRef.current;
        if (!last) {
          reset();
          return;
        }
        if (last.kind === 'image') startImageAnalysis(last.dataBase64, last.meta);
        else startAnalysis(last.text, last.meta);
      }

      function submitPaste() {
        if (!pasteText.trim() || countCharacters(pasteText) > MAX_INPUT_CHARS) return;
        const text = pasteText;
        setPasteOpen(false);
        startAnalysis(text, { fileName: t('paste.fileName'), fileSize: 0 });
      }

      function dataTransferHasFiles(event) {
        const types = event.dataTransfer && event.dataTransfer.types;
        if (!types) return false;
        for (let index = 0; index < types.length; index += 1) {
          if (types[index] === 'Files') return true;
        }
        return false;
      }

      function onDragEnter(event) {
        if (!dataTransferHasFiles(event)) return;
        event.preventDefault();
        dragDepthRef.current += 1;
        setDragActive(true);
      }

      function onDragOver(event) {
        if (!dataTransferHasFiles(event)) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
      }

      function onDragLeave(event) {
        if (dragDepthRef.current === 0) return;
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
        if (dragDepthRef.current === 0) setDragActive(false);
      }

      function onDrop(event) {
        if (!dataTransferHasFiles(event)) return;
        event.preventDefault();
        event.stopPropagation();
        dragDepthRef.current = 0;
        setDragActive(false);
        const files = event.dataTransfer && event.dataTransfer.files;
        if (files && files.length > 0) void acceptFiles(files);
      }

      function renderIdle() {
        const pasteChars = countCharacters(pasteText);
        const overLimit = pasteChars > MAX_INPUT_CHARS;
        if (memoryOpen) {
          return h(MemoryView, {
            records: memory,
            t,
            onOpen: openMemoryRecord,
            onDelete: removeMemory,
            onClose: () => setMemoryOpen(false),
          });
        }
        if (pasteOpen) {
          return h('div', { className: 'rl-idle rl-reveal' },
            h('section', { className: 'rl-paste-card', 'aria-label': t('paste.title') },
              h('div', { className: 'rl-paste-head' },
                h('h3', { className: 'rl-paste-title' }, t('paste.title')),
                h('span', { className: cx('rl-paste-count', overLimit && 'is-over') }, t('paste.count', { count: pasteChars.toLocaleString() }))),
              h('textarea', {
                className: 'rl-textarea',
                value: pasteText,
                placeholder: t('paste.placeholder'),
                'aria-label': t('paste.title'),
                spellCheck: false,
                autoFocus: true,
                onChange: (event) => setPasteText(event.target.value),
              }),
              overLimit && h('p', { className: 'rl-paste-warn', role: 'alert' }, t('paste.overLimit')),
              h('div', { className: 'rl-paste-actions' },
                h('button', {
                  type: 'button',
                  className: 'rl-btn rl-btn--link rl-paste-pick',
                  onClick: () => inputRef.current && inputRef.current.click(),
                }, icon('upload', 15), t('drop.choose')),
                h('button', { type: 'button', className: 'rl-btn rl-btn--ghost', onClick: () => setPasteOpen(false) }, t('paste.cancel')),
                h('button', {
                  type: 'button',
                  className: 'rl-btn rl-btn--primary',
                  disabled: !pasteText.trim() || overLimit,
                  onClick: submitPaste,
                }, icon('bookspark', 16), t('paste.submit')))));
        }
        return h('div', { className: 'rl-idle rl-reveal' },
          h('section', { className: 'rl-dropzone', 'aria-label': t('drop.title') },
            h('div', { className: 'rl-drop-icon' }, icon('bookspark', 42)),
            h('h2', { className: 'rl-drop-title' }, t('drop.title')),
            h('p', { className: 'rl-drop-sub' }, t('drop.subtitle')),
            h('div', { className: 'rl-feature-row' },
              ['feature.subject', 'feature.difficulty', 'feature.byGenre', 'feature.golden', 'feature.formats'].map((key) => h('span', { key, className: 'rl-feature-chip' },
                h('span', { className: 'rl-feature-dot', 'aria-hidden': true }),
                t(key)))),
            h('div', { className: 'rl-drop-actions' },
              h('button', { type: 'button', className: 'rl-btn rl-btn--primary rl-btn--lg', onClick: () => inputRef.current && inputRef.current.click() },
                icon('upload', 18), t('drop.choose')),
              h('span', { className: 'rl-drop-or' }, t('drop.or')),
              h('button', {
                type: 'button',
                className: 'rl-btn rl-btn--link',
                onClick: () => setPasteOpen(true),
              }, icon('clipboard', 15), t('drop.paste'))),
            h('div', { className: 'rl-drop-foot' },
              h('div', { className: 'rl-formats' }, icon('file', 13), t('drop.formats')),
              h('div', { className: 'rl-privacy' }, icon('lock', 13), t('drop.privacy')))));
      }

      function renderLoading() {
        const isImage = state.kind === 'image';
        const hints = isImage
          ? ['loading.imageHint1', 'loading.imageHint2', 'loading.imageHint3']
          : ['loading.hint1', 'loading.hint2', 'loading.hint3'];
        const hint = elapsed > 12 ? t(hints[2]) : elapsed > 4 ? t(hints[1]) : t(hints[0]);
        const title = isImage ? t('loading.imageTitle') : t('loading.title');
        const metaLine = isImage
          ? t('loading.imageMeta', { name: state.fileName || 'image', seconds: elapsed })
          : `${state.fileName || t('paste.fileName')} · ${t('file.chars', { chars: (state.chars || 0).toLocaleString() })} · ${t('loading.elapsed', { seconds: elapsed })}`;
        return h('div', { className: 'rl-state rl-reveal' },
          h('div', { className: 'rl-state-card' },
            h('div', { className: 'rl-spinner', 'aria-hidden': true }),
            h('h2', { className: 'rl-state-title' }, title),
            h('p', { className: 'rl-state-message', role: 'status', 'aria-live': 'polite' }, hint),
            h('div', { className: 'rl-progress', 'aria-hidden': true }, h('span')),
            h('div', { className: 'rl-loadmeta' }, metaLine),
            h('div', { className: 'rl-state-actions' },
              h('button', { type: 'button', className: 'rl-btn rl-btn--ghost', onClick: cancel }, icon('x', 16), t('action.cancel')))));
      }

      function renderError() {
        return h('div', { className: 'rl-state rl-state--error rl-reveal', role: 'alert' },
          h('div', { className: 'rl-state-card' },
            h('div', { className: 'rl-error-glyph' }, icon('alert', 27)),
            h('h2', { className: 'rl-state-title' }, t('error.title')),
            h('p', { className: 'rl-state-message' }, state.error),
            state.fileName && h('div', { className: 'rl-loadmeta' }, state.fileName),
            h('div', { className: 'rl-state-actions' },
              state.retryable && h('button', { type: 'button', className: 'rl-btn rl-btn--primary', onClick: retry },
                icon('refresh', 16), t('action.retry')),
              h('button', {
                type: 'button',
                className: cx('rl-btn', state.retryable ? 'rl-btn--secondary' : 'rl-btn--primary'),
                onClick: reset,
              }, icon('file', 16), t('action.chooseOther'))),
            h('p', { className: 'rl-error-hint' }, t(state.retryable ? 'error.hint' : 'error.hintNoRetry'))));
      }

      return h('div', {
        className: 'rl-page',
        ref: rootRef,
        onDragEnter,
        onDragOver,
        onDragLeave,
        onDrop,
      },
      h('style', null, CSS),
      h('input', {
        ref: inputRef,
        type: 'file',
        accept: '.txt,.md,.markdown,.text,.docx,.png,.jpg,.jpeg,.webp,text/plain,text/markdown,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/png,image/jpeg,image/webp',
        'aria-label': t('a11y.chooseFile'),
        style: { display: 'none' },
        onChange: (event) => {
          const files = event.target.files ? Array.from(event.target.files) : [];
          event.target.value = '';
          if (files.length > 0) void acceptFiles(files);
        },
      }),
      h('div', { className: 'rl-shell' },
        h(BrandHeader, {
          t,
          memoryCount: memory.length,
          memoryOpen,
          memoryDisabled: state.phase === 'analyzing',
          onOpenMemory: openMemory,
        }),
        state.phase === 'idle' && renderIdle(),
        state.phase === 'analyzing' && renderLoading(),
        state.phase === 'error' && renderError(),
        state.phase === 'done' && h(ResultView, { state, t, rootRef, onReset: reset })),
      dragActive && h('div', { className: 'rl-drag-veil', role: 'status', 'aria-live': 'assertive' },
        h('div', { className: 'rl-drag-veil-inner' },
          h('div', { className: 'rl-drag-veil-icon' }, icon('upload', 32)),
          h('h2', { className: 'rl-drag-veil-title' }, t('drag.title')),
          h('p', { className: 'rl-drag-veil-sub' }, t('drag.subtitle')))));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICTS), 'reading-lens: dictionaries');
        const t = ctx.locale.bind(NS);

        function MainPanel() {
          return h(ReadingLensPanel, { ctx, t });
        }

        function SidebarEntryIcon(props) {
          return h(ReadingGlyph, { size: props && props.size ? props.size : 16, active: !!(props && props.active) });
        }

        ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: 'reading-lens',
          locale: NS,
        }, MainPanel));

        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: 'reading-lens',
          order: 15,
          label: () => t('nav.label'),
          locale: NS,
        }, SidebarEntryIcon));
      },
    };
  },
});
