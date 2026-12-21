# 🚀 Астрономічний гід — RAG-чатбот (Варіант 3.30)
[![Demo](https://img.shields.io/badge/Demo-Live-green)](https://huggingface.co/spaces/Domukhovska/astro-rag-3-30)
## 📖 Опис
Спеціалізований RAG-асистент для варіанту 3.30 з базою знань про планети, зорі та космічні місії NASA і ESA. Повний пайплайн обробки документів і генерації відповідей запускається в Google Colab, а статична вебверсія розгорнута на Hugging Face Spaces.
## ✨ Функціональність
- ✅ Пошук і відповіді на запити з локальної бази знань (`planets.md`, `stars.md`, `nasa_missions.md`, `esa_missions.md`) та оброблених `.jsonl`-фрагментів
- ✅ Фільтрація за темами (`Усе`, `Планети`, `Зорі`, `NASA`, `ESA`) та швидкі підказки в інтерфейсі
- ✅ Підтримка опціонального підключення зовнішнього API / Gradio-ендпоінта для інтерактивної перевірки
- ✅ Підготовка чанків, метаданих і цитування джерел у RAG-пайплайні
## 🛠️ Технології
- Python 3.10+ / LangChain / LlamaIndex / Gradio
- Hugging Face Embeddings (`intfloat/multilingual-e5-small`) та модель Qwen (запуск у Google Colab)
- HTML5 / CSS3 / JavaScript (Static Space на Hugging Face)
## 🚀 Швидкий старт
```bash
git clone [https://github.com/myroslavadomukhovska11tni2022-del/astro-rag-3-30.git](https://github.com/myroslavadomukhovska11tni2022-del/astro-rag-3-30.git)
cd astro-rag-3-30
pip install -r requirements.txt
python app/gradio_app.py
