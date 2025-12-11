import re
import pickle
import os
# from stop_words import get_stop_words

# Danh sách stopwords phù hợp với tập dữ liệu này
vietnamese_stopwords = ["tôi","bạn","là","của","không","và","một","có","đã","được","người","các","đó","những",
"này","về","cho","khi","đâu","thì","trong","ta","như","tại","ai","đi","gì","ra","cái",
"nhưng","chứ","đến","nó","để","thế","đấy","đâu","rằng","sao","điều","đây","làm","khác",
"hoặc","nói","bị","sự","nào","đang","chỉ","từ","họ","xóa","nhiều","hơn","cũng"]
#Hàm xóa stopwords
def clear_stopwords(text):
    text = text.lower()
    for stopword in vietnamese_stopwords:
        pattern = r"\b" + re.escape(stopword) + r"\b"
        text = re.sub(pattern, "", text)
    return text.strip()

#Hàm làm sạch text
# Danh sách từ viết tắt phổ biến
abbreviations = {
    r'\bko\b': 'không',
    r'\bk\b': 'không',
    r'\bdc\b': 'được',
    r'\bthik\b': 'thích',
    r'\bj\b': 'gì',
    r'\bhj\b': 'haha',
    r'\bvs\b': 'với'
}

def clean_text(text):
    text = text.lower()
    for abbr, full in abbreviations.items():
        text = re.sub(abbr, full, text)
    #Dùng để thay thế các ký tự không phải là text - dấu ^ là phủ định 
    text = re.sub(r'[^a-zA-Z0-9À-ỹ\s]', ' ', text)
    #Loại bỏ các khoảng cách dài hơn 1 cách
    text = re.sub(r'\s+', ' ', text).strip()
    
    return text
# End hàm làm sạch text

#Hàm xóa liên kết trong câu
def clear_link(st):
    word = re.sub(r'((http|https)\:\/\/)?[a-zA-Z0-9\.\/\?\:@\-_=#]+\.([a-zA-Z]){2,6}([a-zA-Z0-9\.\&\/\?\:@\-_=#])*', 
                '', st, flags=re.MULTILINE)
    word = re.sub(r'(@[^\s]*)', "", word)
    return word
# Tạo hàm cuối cùng để match các hàm xử lý trên lại
def final_text(text):
    text.lower()
    text = clear_link(text)
    text = clear_stopwords(text)
    text = clean_text(text)
    return text

# Lấy đường dẫn hiện tại của file htai
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
VECTOR_PATH = os.path.join(BASE_DIR, "vectorizer.pkl")

with open(VECTOR_PATH, "rb") as f:
    vectorizer = pickle.load(f)
def embedding(text):
    st_tf_idf = vectorizer.transform([text])
    return st_tf_idf


#Hàm cuối cùng tổng quát để xử lý và mã hóa text
def process_text(text):
    word = final_text(text)
    return embedding(word)