import streamlit as st
import langchain
from langchain_google_genai import ChatGoogleGenerativeAI
from dotenv import load_dotenv
load_dotenv()
import zipfile
from docx import Document
from pypdf import PdfReader
import os
os.environ["GOOGLE_API_KEY"]=os.getenv("gemini")
st.set_page_config(page_title="Chatbot",page_icon="🥹")
st.title("Website making using Resume by AI")
files=st.file_uploader("upload file at here")
def extract_docx_text(file):
    doc = Document(file)
    text = ""
    for para in doc.paragraphs:
        text += para.text + "\n"
    return text
if files:
    filedata=extract_docx_text(files)

    message=[("system","""Behave like a froent developer who have more than 25 years experience to build froentend.
              Based on user upoloaded make a beautilful portfolio website which is looking real website with combination of red and blue color webpage.
              dont send ``` it is importnat.
              The output should be in the below formate only.
              --html--
              [html]
              --html--
              --css--
              [css]
              --css--
              --js--
              [javascripts code]
              --js--
              """)]
    message.append(("user",filedata))
    model=ChatGoogleGenerativeAI(model="gemini-2.5-flash")
    response=model.invoke(message)
    with open("index.html","w") as file:
        file.write(response.content.split("--html--")[1])
    with open("style.css","w") as file:
        file.write(response.content.split("--css--")[1])
    with open("script.js","w") as file:
        file.write(response.content.split("--js--")[1])
    with zipfile.ZipFile("text.zip","w") as file:
        file.write("index.html")
        file.write("style.css")
        file.write("script.js")
    st.download_button("click here to download",open("text.zip","rb"),file_name="text1.zip")   
    st.write("sucess")
