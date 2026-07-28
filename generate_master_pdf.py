import sys
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36
    )

    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=colors.HexColor('#1e1b4b'),
        spaceAfter=6
    )

    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor('#475569'),
        spaceAfter=14
    )

    h2_style = ParagraphStyle(
        'SectionH2',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=17,
        textColor=colors.HexColor('#4338ca'),
        spaceBefore=14,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=6
    )

    code_style = ParagraphStyle(
        'CodeStyle',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor('#0f172a'),
        backColor=colors.HexColor('#f1f5f9'),
        borderColor=colors.HexColor('#cbd5e1'),
        borderWidth=1,
        borderPadding=6,
        spaceBefore=4,
        spaceAfter=8
    )

    story = []

    # Header Banner
    story.append(Paragraph("OmniBI Hub - Master Project & Career Guide", title_style))
    story.append(Paragraph("Complete Business Analytics Suite (Excel + SQL + Python ML + Power BI)", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#6366f1'), spaceAfter=12))

    # Section 1: Project Overview & Paths
    story.append(Paragraph("1. Project Summary & Local PC Path", h2_style))
    story.append(Paragraph(
        "<b>OmniBI Hub</b> is a full-stack Enterprise Business Intelligence & Predictive Analytics Platform. "
        "It connects financial sales analytics, customer RFM clustering, and HR employee turnover prediction into a single interface.",
        body_style
    ))
    
    path_box = (
        "<b>Local Project Path on your PC:</b> C:\\Users\\Asus\\.gemini\\antigravity\\scratch\\omnibi-hub<br/>"
        "<b>Local Dev Server URL:</b> http://localhost:3000<br/>"
        "<b>Command to Run App:</b> Open CMD -> type <code>cd C:\\Users\\Asus\\.gemini\\antigravity\\scratch\\omnibi-hub</code> -> type <code>npm run dev</code>"
    )
    story.append(Paragraph(path_box, code_style))

    # Section 2: Key Modules & Features
    story.append(Paragraph("2. Key Modules & Technology Breakdown", h2_style))
    
    table_data = [
        [Paragraph("<b>Module Name</b>", body_style), Paragraph("<b>Tech Stack</b>", body_style), Paragraph("<b>Core Functionality & Business Value</b>", body_style)],
        [
            Paragraph("Sales Dashboard", body_style),
            Paragraph("Power BI / Excel / React", body_style),
            Paragraph("Revenue, Profit Margin %, YoY growth trends, regional slicers, VLOOKUP/SUMIFS formulas, one-click .xlsx export.", body_style)
        ],
        [
            Paragraph("Customer Segmentation", body_style),
            Paragraph("SQL Studio / Python ML", body_style),
            Paragraph("In-browser interactive SQL query runner (SELECT, GROUP BY, WHERE), Python Scikit-Learn RFM K-Means clustering, AI campaign recommendations.", body_style)
        ],
        [
            Paragraph("HR Attrition Analysis", body_style),
            Paragraph("Predictive Analytics", body_style),
            Paragraph("Turnover heatmaps, overtime strain analysis, real-time employee Attrition Risk Score % calculator & retention cost estimator.", body_style)
        ],
        [
            Paragraph("Data Studio", body_style),
            Paragraph("CSV Engine", body_style),
            Paragraph("Raw database table browser & custom enterprise CSV file importer.", body_style)
        ]
    ]
    t = Table(table_data, colWidths=[110, 110, 320])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#e0e7ff')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.HexColor('#1e1b4b')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
        ('TOPPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t)

    # Section 3: GitHub Upload Guide
    story.append(Spacer(1, 8))
    story.append(Paragraph("3. Step-by-Step GitHub Upload Instructions", h2_style))
    story.append(Paragraph("Follow these exact steps to push this project to your GitHub account:", body_style))

    git_steps = (
        "<b>Step A:</b> Open <b>https://github.com/new</b> in your browser.<br/>"
        "• Repository Name: <b>omnibi-hub</b><br/>"
        "• Description: <b>Enterprise BI Suite (Excel, SQL, Python ML, Power BI)</b><br/>"
        "• Select <b>Public</b> and click <b>Create repository</b>.<br/><br/>"
        "<b>Step B:</b> Open Command Prompt on PC and copy-paste these commands:"
    )
    story.append(Paragraph(git_steps, body_style))

    git_code = (
        "cd C:\\Users\\Asus\\.gemini\\antigravity\\scratch\\omnibi-hub<br/>"
        "git init<br/>"
        "git add .<br/>"
        "git commit -m \"Initial commit: Enterprise BI Suite\"<br/>"
        "git branch -M main<br/>"
        "git remote add origin https://github.com/YOUR_GITHUB_USERNAME/omnibi-hub.git<br/>"
        "git push -u origin main"
    )
    story.append(Paragraph(git_code, code_style))

    # Section 4: LinkedIn Post Template
    story.append(Spacer(1, 6))
    story.append(Paragraph("4. Professional LinkedIn Post Template", h2_style))
    story.append(Paragraph("Copy and paste this post on LinkedIn to showcase your project to recruiters:", body_style))

    linkedin_text = (
        "🚀 Excited to launch OmniBI Hub – an Enterprise Business Intelligence & Predictive Analytics Platform!<br/><br/>"
        "Modern businesses generate massive amounts of data across sales, customer transactions, and HR. I built OmniBI Hub to combine Excel, SQL, Python Machine Learning, and Power BI/Tableau style dashboards into a single unified analytics platform.<br/><br/>"
        "💡 <b>Core Modules & Features:</b><br/>"
        "📊 <b>1. Sales Performance Dashboard (Power BI + Excel):</b> Tracks Revenue, Profit Margin %, Units Sold, Regional Slicers, and export formatted .xlsx Excel files.<br/>"
        "🎯 <b>2. Customer Segmentation (SQL + Python ML):</b> In-browser SQL query studio + Scikit-Learn RFM K-Means clustering sandbox for buyer personas.<br/>"
        "👥 <b>3. HR Attrition Analysis:</b> turnover driver heatmap + real-time employee Attrition Risk Score % predictor & retention cost calculator.<br/>"
        "🎛️ <b>4. Data Studio:</b> CSV file importer & raw dataset inspector.<br/><br/>"
        "🛠️ <b>Tech Stack:</b> React 18, Vite, Python ML, In-Browser SQL Engine, SheetJS (Excel), Recharts.<br/><br/>"
        "📁 <b>GitHub Repo:</b> https://github.com/YOUR_GITHUB_USERNAME/omnibi-hub<br/><br/>"
        "#DataAnalytics #BusinessIntelligence #Python #SQL #Excel #PowerBI #MachineLearning #ReactJS #DataScience"
    )
    story.append(Paragraph(linkedin_text, code_style))

    # Section 5: Resume Bullet Points & Interview Talking Points
    story.append(Spacer(1, 6))
    story.append(Paragraph("5. Resume Bullet Points & Interview Talking Points", h2_style))
    
    resume_text = (
        "<b>Add to your Resume / CV under Projects:</b><br/>"
        "• <b>OmniBI Hub - Enterprise BI & Analytics Platform:</b> Built a full-stack Business Intelligence suite integrating Excel, SQL, Python ML, and Power BI visualization paradigms.<br/>"
        "• <b>Customer RFM & SQL Engine:</b> Developed an embedded SQL Query Studio and Python Scikit-Learn K-Means clustering engine to segment customers into 4 RFM personas.<br/>"
        "• <b>HR Attrition Predictive Model:</b> Designed an interactive employee turnover risk calculator estimating attrition probability score (%) and financial replacement costs.<br/>"
        "• <b>Excel Data Pipeline:</b> Engineered automated .xlsx data export pipelines using SheetJS with built-in VLOOKUP and SUMIFS formula generators."
    )
    story.append(Paragraph(resume_text, body_style))

    doc.build(story)
    print(f"Master PDF Successfully Generated at: {output_path}")

if __name__ == "__main__":
    generate_pdf("C:\\Users\\Asus\\Desktop\\OmniBI_Hub_Master_Guide.pdf")
    generate_pdf("C:\\Users\\Asus\\.gemini\\antigravity\\scratch\\omnibi-hub\\OmniBI_Hub_Master_Guide.pdf")
