# Iris Classifier Web App

Bu proje, PyTorch kullanılarak eğitilmiş bir derin öğrenme modelini FastAPI ile birleştirerek Iris çiçeği türlerini (Setosa, Versicolor, Virginica) tahmin eden bir web uygulamasıdır.

## 🚀 Özellikler

*   **Makine Öğrenmesi:** PyTorch kullanılarak oluşturulmuş ve eğitilmiş yapay sinir ağı modeli (`model.py`).
*   **Backend:** FastAPI ile geliştirilmiş, yüksek performanslı ve asenkron REST API (`main.py`).
*   **Frontend:** Kullanıcıların çiçek ölçülerini girerek anında tahmin alabileceği modern ve duyarlı bir web arayüzü (HTML/CSS/JS).

## 🛠️ Teknolojiler

*   **Python 3.x**
*   **FastAPI:** API sunucusu ve endpoint yönetimi.
*   **Uvicorn:** ASGI web sunucusu.
*   **PyTorch:** Derin öğrenme modelinin tanımlanması ve çalıştırılması.
*   **Pydantic:** Veri doğrulama (Data validation).
*   **HTML / CSS (Vanilla) / JavaScript:** Frontend arayüzü.

## 📦 Kurulum

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin.

1.  **Depoyu Klonlayın veya İndirin:**
    Proje dosyalarının bulunduğu dizine terminal (komut satırı) üzerinden gidin.

2.  **Gerekli Kütüphaneleri Yükleyin:**
    Aşağıdaki komutu çalıştırarak `requirements.txt` içerisindeki bağımlılıkları yükleyin:
    ```bash
    pip install -r requirements.txt
    ```

## 💻 Kullanım

1.  **Sunucuyu Başlatın:**
    Terminalde proje dizinindeyken aşağıdaki komutu çalıştırarak FastAPI sunucusunu başlatın:
    ```bash
    uvicorn main:app --reload
    ```
    *(Not: `--reload` bayrağı, kodda bir değişiklik yaptığınızda sunucunun otomatik olarak yeniden başlamasını sağlar.)*

2.  **Web Arayüzüne Erişin:**
    Tarayıcınızı açın ve şu adrese gidin:
    [http://127.0.0.1:8000](http://127.0.0.1:8000)

3.  **API Dokümantasyonu (Swagger UI):**
    FastAPI'nin otomatik oluşturduğu etkileşimli API dokümantasyonunu incelemek ve test etmek için:
    [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

## 📡 API Uç Noktaları (Endpoints)

### `GET /`
Ana sayfa web arayüzünü (`static/index.html`) sunar.

### `POST /predict`
Gönderilen Iris çiçeği özelliklerine göre modelin tahminini döndürür.

**İstek (Request) Gövdesi Örneği:**
```json
{
  "sepal_length": 5.1,
  "sepal_width": 3.5,
  "petal_length": 1.4,
  "petal_width": 0.2
}
```

**Yanıt (Response) Örneği:**
```json
{
  "predicted_class": 0,
  "class_name": "Setosa",
  "probabilities": {
    "Setosa": 99.8,
    "Versicolor": 0.1,
    "Virginica": 0.1
  }
}
```

## 📂 Proje Yapısı

*   `main.py`: FastAPI uygulaması, route tanımlamaları ve modelin yüklenip çalıştırıldığı ana dosya.
*   `model.py`: PyTorch tabanlı `IrisClassifier` sınıfının mimarisi.
*   `iris_classification_model.pth`: Eğitilmiş model ağırlıkları.
*   `requirements.txt`: Projenin çalışması için gereken Python paketlerinin listesi.
*   `09-iris.csv`: Model eğitimi için kullanılan veri seti.
*   `static/`: Web arayüzü dosyalarını içerir (`index.html`, `style.css` vb.).
