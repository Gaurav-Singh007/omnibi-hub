import sys
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf(filename="OmniBI_Hub_Project_Guide.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40
    )

    styles = getSampleStyleSheet()
    
    # Custom Styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#1e1b4b'),
        spaceAfter=12
    )

    subtitle_style = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor('#475569'),
        spaceAfter=20
    )

    h2_style = ParagraphStyle(
        'SectionH2',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=18,
        textColor=colors.HexColor('#4338ca'),
        spaceBefore=14,
        spaceAfter=8
    )

    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['BodyText'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#1e293b'),
        spaceAfter=6
    )

    code_style = ParagraphStyle(
        'CodeStyle',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#0f172a'),
        backColor=colors.HexColor('#f1f5f9'),
        borderColor=colors.HexColor('#cbd5e1'),
        borderWidth=1,
        borderPadding=8,
        spaceBefore=6,
        spaceAfter=10
    )

    story = []

    # Title Banner
    story.append(Paragraph("OmniBI Hub - Project Guide & Upload Kit", title_style))
    story.append(Paragraph("Complete Business Intelligence Suite (Excel + SQL + Python ML + Power BI)", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=2, color=colors.HexColor('#6366f1'), spaceAfter=15))

    # Project Overview
    story.append(Paragraph("1. Project Overview & Deliverables", h2_style))
    story.append(Paragraph(
        "<b>OmniBI Hub</b> is a high-performance Enterprise Business Intelligence Web Application. "
        "It integrates Sales Performance Dashboards (Power BI/Tableau visual style with live Excel export), "
        "Customer Segmentation (In-Browser SQL Query Studio + Python Scikit-Learn RFM K-Means Clustering), "
        "and HR Attrition Analysis (Data-driven employee turnover risk predictor & retention strategy generator).",
        body_style
    ))

    # Core Features Summary Table
    story.append(Spacer(1, 6))
    table_data = [
        [Paragraph("<b>Module</b>", body_style), Paragraph("<b>Tech Stack</b>", body_style), Paragraph("<b>Key Capabilities</b>", body_style)],
        [Paragraph("Sales Dashboard", body_style), Paragraph("Power BI / Excel / React", body_style), Paragraph("Revenue/Profit metrics, regional slice & dice, .xlsx Excel exporter, VLOOKUP/SUMIFS formulas.", body_style)],
        [Paragraph("Customer Segmentation", body_style), Paragraph("SQL / Python ML", body_style), Paragraph("Interactive SQL query sandbox, RFM K-Means clustering, scatterplot matrix, targeted campaigns.", body_style)],
        [Paragraph("HR Attrition Analysis", body_style), Paragraph("Predictive Model", body_style), Paragraph("Overtime & salary turnover correlation, real-time employee risk predictor %, cost calculator.", body_style)],
        [Paragraph("Data Studio", body_style), Paragraph("CSV Engine", body_style), Paragraph("Raw data inspector, custom enterprise CSV file importer.", body_style)]
    ]
    t = Table(table_data, colWidths=[120, 110, 280])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#e0e7ff')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.HexColor('#1e1b4b')),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
        ('TOPPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(t)
    story.append(Spacer(1, 14))

    # GitHub Setup Instructions
    story.append(Paragraph("2. GitHub Repository Upload Instructions", h2_style))
    story.append(Paragraph("Follow these steps to upload your project repository to GitHub:", body_style))
    
    github_steps = (
        "<b>Step 1:</b> Create a new repository on GitHub (https://github.com/new)<br/>"
        "Name: <b>omnibi-hub</b> | Description: <b>Enterprise BI Suite (Excel, SQL, Python ML, Power BI)</b><br/>"
        "Keep it Public and do NOT check 'Add a README file'.<br/><br/>"
        "<b>Step 2:</b> Run these commands in Terminal / Command Prompt:<br/>"
    )
    story.append(Paragraph(github_steps, body_style))

    git_code = (
        "cd C:\\Users\\Asus\\.gemini\\antigravity\\scratch\\omnibi-hub<br/>"
        "git init<br/>"
        "git add .<br/>"
        "git commit -m \"Initial commit: Enterprise BI Suite with Excel, SQL, Python ML & Power BI\"<br/>"
        "git branch -M main<br/>"
        "git remote add origin https://github.com/YOUR_USERNAME/omnibi-hub.git<br/>"
        "git push -u origin main"
    )
    story.append(Paragraph(git_code, code_style))

    # LinkedIn Post Template
    story.append(Spacer(1, 10))
    story.append(Paragraph("3. LinkedIn Post Copy-Paste Template", h2_style))
    story.append(Paragraph("Copy and paste this post to share your project with recruiters and your network:", body_style))

    linkedin_text = (
        "🚀 Excited to launch OmniBI Hub – an Enterprise Business Intelligence & Predictive Analytics Platform!<br/><br/>"
        "Modern businesses generate massive amounts of data across sales, customer transactions, and HR. I built OmniBI Hub to combine Excel, SQL, Python Machine Learning, and Power BI/Tableau style dashboards into a single unified analytics platform.<br/><br/>"
        "💡 <b>Core Modules & Features:</b><br/>"
        "📊 <b>1. Sales Performance Dashboard (Power BI + Excel):</b> Track Revenue, Profit Margin %, Units Sold, Regional Slicers, and export formatted .xlsx Excel files.<br/>"
        "🎯 <b>2. Customer Segmentation (SQL + Python ML):</b> In-browser SQL query studio + Scikit-Learn RFM K-Means clustering sandbox for buyer personas.<br/>"
        "👥 <b>3. HR Attrition Analysis:</b> turnover driver heatmap + real-time employee Attrition Risk Score % predictor & retention cost calculator.<br/>"
        "🎛️ <b>4. Data Studio:</b> CSV file importer & raw dataset inspector.<br/><br/>"
        "🛠️ <b>Tech Stack:</b> React 18, Vite, Python ML, In-Browser SQL Engine, SheetJS (Excel), Recharts.<br/><br/>"
        "📁 <b>GitHub Repo:</b> https://github.com/YOUR_USERNAME/omnibi-hub<br/><br/>"
        "#DataAnalytics #BusinessIntelligence #Python #SQL #Excel #PowerBI #MachineLearning #ReactJS #DataScience"
    )
    story.append(Paragraph(linkedin_text, code_style))

    # Build Document
    doc.build(story)
    print(f"PDF Successfully Generated: {os.path.abspath(filename)}")

if __name__ == "__main__":
    generate_pdf()
