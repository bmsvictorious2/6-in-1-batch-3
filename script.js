function checkAnswers() {
    let totalMarks = 0;
    const studentName = document.getElementById("studentName")?.value || "";
    document.getElementById("displayName").innerText = studentName ? `Student Name: ${studentName}` : "Student Name: Not Provided";

    // Q1
    if (document.getElementById("q1_0")?.checked) totalMarks += 5;

    // Q2
    if (document.getElementById("q2")?.value === "Spam or Not Spam") totalMarks += 5;

    // Q3
    const q3 = document.querySelector('input[name="q3"]:checked');
    if (q3 && q3.value === "Pixel-level classification") totalMarks += 5; // correct is "The input details given"

    // Q4
    const q4 = document.querySelector('input[name="q4"]:checked');
    if (q4 && q4.value === "Regression") totalMarks += 5; // "Both input and output values"

    // Q5
    if (document.getElementById("q5")?.value === "Transparency") totalMarks += 5; // "Predicting the price of a house"

    // Q6
    const q6 = document.querySelector('input[name="q6"]:checked');
    if (q6 && q6.value === "Inclusiveness") totalMarks += 5; // "Grouping similar records together"

    // Q7
    if (document.getElementById("q7")?.value === "OCR") totalMarks += 5; // "Analyzing pictures and videos"

    // Q8
    if (document.getElementById("q8")?.value === "Face recognition") totalMarks += 5; // "Telling what is in a picture"

    // Q9
    const q9 = document.querySelector('input[name="q9"]:checked');
    if (q9 && q9.value === "Regression") totalMarks += 5; // "Phone screen unlock using face"

    // Q10
    const q10 = document.querySelector('input[name="q10"]:checked');
    if (q10 && q10.value === "Gaze estimation") totalMarks += 5; // "The type and location of objects"

    // Q11
    if (document.getElementById("q11")?.value === "Privacy and Security") totalMarks += 5;

    // Q12
    const q12 = document.querySelector('input[name="q12"]:checked');
    if (q12 && q12.value === "French detected with 91% certainty") totalMarks += 5; // Actually "Classification"

    // Q13
    const q13 = document.querySelector('input[name="q13"]:checked');
    if (q13 && q13.value === "Stemming") totalMarks += 5; // Should be "Sentiment analysis"

    // Q14
    const q14 = document.querySelector('input[name="q14"]:checked');
    if (q14 && q14.value === "Stopword removal") totalMarks += 5; // Should be "Speech synthesis"

    // Q15
    const q15 = document.querySelector('input[name="q15"]:checked');
    if (q15 && q15.value === "Vectorization") totalMarks += 5; // Should be "Clustering"

    // Q16
    const q16 = document.querySelector('input[name="q16"]:checked');
    if (q16 && q16.value === "3") totalMarks += 5; // Fine-tuning

    // Q17
    if (document.getElementById("q17")?.value === "Key phrase extraction") totalMarks += 5; // Should be "Transparency"

    // Q18
    if (document.getElementById("q18")?.value === "Generative AI") totalMarks += 5; // Should be "Privacy and Security"

    // Q19
    const q19 = document.querySelector('input[name="q19"]:checked');
    if (q19 && q19.value === "Intent detection") totalMarks += 5; // Should be "Tokenization"

    // Q20
    if (document.getElementById("q20")?.value === "6 correct positive predictions") totalMarks += 10; // Should be "Sentiment analysis"

    // Q21
    if (document.getElementById("q21")?.value === "Fine-tuning") totalMarks += 5; // Should be "Breaking text into smaller parts"

    // Q22
    const q22 = document.querySelector('input[name="q22"]:checked');
    if (q22 && q22.value === "Equal performance across user groups") totalMarks += 10; // Correct: NLP = Natural Language Processing

    // Q23
    if (document.getElementById("q23")?.value === "Highlights edges") totalMarks += 10; // Should be "All of these"

    // Q24
    if (document.getElementById("q24")?.value === "Bags of Words") totalMarks += 10; // Should be "Play" (Stemming)

    // Q25
    if (document.getElementById("q25")?.value === "Language detection") totalMarks += 10; // Should be "Apple, iPhone 15, California"

    // Q26
    const q26 = document.querySelector('input[name="q26"]:checked');
    if (q26 && q26.value === "Logistic regression") totalMarks += 10; // Should be "Spanish"

    // Q27
    const q27 = document.querySelector('input[name="q27"]:checked');
    if (q27 && q27.value === "Image classification") totalMarks += 10; // Should be "Produce new text, images, or sound"

    // Q28
    if (document.getElementById("q28")?.value === "Both") totalMarks += 10; // Correct: Word counts

    // Q29
    const q29 = document.querySelector('input[name="q29"]:checked');
    if (q29 && q29.value === "Intent detection") totalMarks += 10; // Should be "The labels are not known"

    // Q30
    const q30 = document.querySelector('input[name="q30"]:checked');
    if (q30 && q30.value === "Keyword extraction") totalMarks += 10; // Should be "Object detection" (image shown)

    // Redirect to results page
    const resultURL = `result.html?name=${encodeURIComponent(studentName)}&marks=${totalMarks}`;
    window.location.href = resultURL;
}
