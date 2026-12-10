import os
import docx
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


def remove_table_borders(table):
    tblPr = table._tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for border_name in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        border = OxmlElement(f'w:{border_name}')
        border.set(qn('w:val'), 'none')
        border.set(qn('w:sz'), '0')
        border.set(qn('w:space'), '0')
        border.set(qn('w:color'), 'auto')
        borders.append(border)
    tblPr.append(borders)


def add_styled_paragraph(doc, text, font_name="Nirmala UI", size=10.5, bold=False,
                         underline=False, align=WD_ALIGN_PARAGRAPH.JUSTIFY,
                         line_spacing=1.25, space_before=0, space_after=8,
                         left_indent=0, first_line_indent=0):
    p = doc.add_paragraph()
    p.alignment = align
    pf = p.paragraph_format
    pf.line_spacing = line_spacing
    pf.space_before = Pt(space_before)
    pf.space_after = Pt(space_after)
    if left_indent:
        pf.left_indent = Inches(left_indent)
    if first_line_indent:
        pf.first_line_indent = Inches(first_line_indent)
    run = p.add_run(text)
    run.font.name = font_name
    run.font.size = Pt(size)
    run.bold = bold
    run.underline = underline
    return p


def create_tamil_template(output_path):
    doc = docx.Document()

    # A4 page setup with balanced margins to guarantee 3-page layout
    for section in doc.sections:
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        section.top_margin = Inches(0.85)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.95)
        section.right_margin = Inches(0.95)

    font_name = "Nirmala UI"

    # =========================================================================
    # PAGE 1: Blank top space for stamp paper + Title + 3 Recital Paragraphs
    # =========================================================================
    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_before = Pt(300)  # ~4.17 in + 0.85 in top margin = ~5.0 in stamp area
    spacer.paragraph_format.space_after = Pt(0)
    spacer.paragraph_format.line_spacing = 1.0

    # Title: Centered, Bold, Underlined
    add_styled_paragraph(
        doc,
        "வாடகை ஒப்பந்தப் பத்திரம்",
        font_name=font_name,
        size=14,
        bold=True,
        underline=True,
        align=WD_ALIGN_PARAGRAPH.CENTER,
        line_spacing=1.15,
        space_after=14,
    )

    # Paragraph 1: Agreement date & House Owner (First Party)
    add_styled_paragraph(
        doc,
        "இன்று {AGREEMENT_DATE_TA} தேதி, {OWNER_ADDRESS} என்ற முகவரியில் வசித்து வரும் "
        "{OWNER_SALUTATION_TA} {OWNER_NAME}, வயது {OWNER_AGE}, இவர் முதல் தரப்பினராகவும் (வீட்டு உரிமையாளர்),",
        font_name=font_name,
        size=10.5,
        line_spacing=1.28,
        space_after=10,
    )

    # Paragraph 2: Renter (Second Party)
    add_styled_paragraph(
        doc,
        "{RENTER_ADDRESS} என்ற முகவரியில் வசித்து வரும் {RENTER_SALUTATION_TA} {RENTER_NAME}, "
        "வயது {RENTER_AGE}, {PARENT_SALUTATION_TA} {PARENT_NAME} அவர்களின் {RELATIONSHIP_TA} "
        "ஆகிய இவர் இரண்டாம் தரப்பினராகவும்,",
        font_name=font_name,
        size=10.5,
        line_spacing=1.28,
        space_after=10,
    )

    # Paragraph 3: Property Recital (on Page 1 per updated template)
    add_styled_paragraph(
        doc,
        "மேற்கூறிய முதல் மற்றும் இரண்டாம் தரப்பினர் மனமொப்பி, கீழ்க்கண்ட சாட்சிகளின் முன்னிலையில் "
        "எழுதிக்கொண்ட வாடகை ஒப்பந்தப் பத்திரம் என்னவென்றால், {PROPERTY_ADDRESS} என்ற முகவரியில் உள்ள "
        "{HOUSE_FLOOR} வீட்டை இரண்டாம் தரப்பினர் குடியிருப்பதற்காக வாடகைக்குக் கேட்க, அதற்கு முதல் "
        "தரப்பினரும் இரண்டாம் தரப்பினருக்கு வாடகைக்கு விடச் சம்மதித்து, கீழ்க்கண்ட நிபந்தனைகளின்படி "
        "இரு தரப்பினரும் சம்மதித்து எழுதிக்கொண்ட வாடகை ஒப்பந்தப் பத்திரம் இதுவாகும்.",
        font_name=font_name,
        size=10.5,
        line_spacing=1.28,
        space_after=0,
    )

    # Mandatory Page Break -> Page 2 ALWAYS starts with நிபந்தனைகள்
    doc.add_page_break()

    # =========================================================================
    # PAGE 2: நிபந்தனைகள் + Clauses 1 to 9 (balanced & airy)
    # =========================================================================
    add_styled_paragraph(
        doc,
        "நிபந்தனைகள்",
        font_name=font_name,
        size=13,
        bold=True,
        underline=True,
        align=WD_ALIGN_PARAGRAPH.LEFT,
        line_spacing=1.2,
        space_after=12,
    )

    clauses_page_2 = [
        (
            "1. மேற்படி வீட்டிற்கு முன்பணமாக ரூ. {ADVANCE_AMOUNT}/- (ரூபாய் {ADVANCE_WORDS} மட்டும்) "
            "{AGREEMENT_DATE_TA} அன்று கொடுக்கப்படுகிறது. அதனை முதல் தரப்பினர் பெற்றுக்கொண்டதற்கான "
            "ரசீதாக இதுவே அமையும். மேற்படி தொகைக்கு வட்டி எதுவும் கிடையாது. இரண்டாம் தரப்பினர் மேற்படி "
            "வீட்டைக் காலி செய்து முதல் தரப்பினரிடம் ஒப்படைக்கும் சமயத்தில், முதல் தரப்பினரிடமிருந்து "
            "முன்பணத் தொகையைத் திரும்பப் பெற்றுக்கொள்ள வேண்டும்."
        ),
        (
            "2. இரண்டாம் தரப்பினர் மேற்படி வீட்டிற்கான மாத வாடகையாக ரூ. {RENT_AMOUNT}/- "
            "(ரூபாய் {RENT_WORDS} மட்டும்) தொகையைப் பிரதி மாதம் 5-ஆம் தேதிக்குள் முதல் தரப்பினரிடம் "
            "செலுத்த வேண்டும். இரண்டாம் தரப்பினர் ஒவ்வொரு மாதமும் தவறாமல் வாடகை செலுத்தி வர வேண்டும்."
        ),
        (
            "3. இரண்டாம் தரப்பினர் மேற்படி வீட்டில் குடியிருப்பதற்காக மட்டுமே பயன்படுத்த வேண்டும். "
            "வேறு எந்தவிதமான சட்டத்திற்குப் புறம்பான நடவடிக்கைகளிலும் ஈடுபடக்கூடாது. மேலும், வீட்டை "
            "வேறு எவருக்கும் உள்வாடகைக்கு விடக்கூடாது."
        ),
        (
            "4. இரண்டாம் தரப்பினர் வாடகைக் காலத்தில் வீட்டிற்கு எவ்விதச் சேதமும் ஏற்படுத்தாமல் நல்ல "
            "முறையில் பராமரித்து வர வேண்டும். ஏதேனும் சேதம் ஏற்பட்டால், அதனைச் சரிசெய்வதற்கான செலவை "
            "இரண்டாம் தரப்பினரே ஏற்றுக்கொள்ள வேண்டும். வீட்டைக் காலி செய்யும்போது, இரண்டாம் தரப்பினர் "
            "வீட்டிற்குப் புதிதாகப் பெயிண்ட் அடித்துக் கொடுத்துவிட்டுச் செல்ல வேண்டும். அவ்வாறு "
            "செய்யாவிட்டால், அதற்கான முழுச் செலவையும் இரண்டாம் தரப்பினரே ஏற்றுக்கொள்ள வேண்டும்."
        ),
        (
            "5. முதல் தரப்பினருக்கு மேற்படி வீட்டைப் பார்வையிட வேண்டிய அவசியம் ஏற்படும் பொழுது, "
            "இரண்டாம் தரப்பினர் அதற்கு எவ்வித மறுப்பும் தெரிவிக்கக்கூடாது."
        ),
        (
            "6. இந்த ஒப்பந்தம் பதினொன்று (11) மாதங்களுக்கு மட்டுமே பொருந்தும். ஒப்பந்தக் காலம் "
            "{START_DATE_TA} முதல் {END_DATE_TA} வரை அமலில் இருக்கும். அதன் பின்னர், இரு தரப்பினரும் "
            "சம்மதித்தால், அக்கால நிலவரப்படி வாடகைத் தொகையை நிர்ணயித்துக்கொண்டு புதிய ஒப்பந்தப் "
            "பத்திரம் எழுதிக்கொள்ளலாம்."
        ),
        "7. ஒரு வீட்டிற்கு ஒரு வாகனம் மட்டுமே அனுமதிக்கப்படும்.",
        "8. மாதந்தோறும் ரூ.500/- பராமரிப்புக் கட்டணம் செலுத்தப்பட வேண்டும்.",
        "9. தினமும் மாலை 6:00 மணி முதல் இரவு 9:30 மணி வரை வாசல் விளக்கு எரிய வேண்டும்.",
    ]

    for clause in clauses_page_2:
        add_styled_paragraph(
            doc,
            clause,
            font_name=font_name,
            size=10.2,
            align=WD_ALIGN_PARAGRAPH.LEFT,
            line_spacing=1.35,
            space_after=8,
            left_indent=0.28,
            first_line_indent=-0.28,
        )

    # Mandatory Page Break -> Page 3 starts with Clause 10
    doc.add_page_break()

    # =========================================================================
    # PAGE 3: Clauses 10 to 11 + Closing + Signatures + சாட்சிகள்
    # =========================================================================
    clauses_page_3 = [
        (
            "10. இரண்டாம் தரப்பினர் வீட்டைக் காலி செய்ய விரும்பினாலும் அல்லது முதல் தரப்பினர் வீட்டைக் "
            "காலி செய்யுமாறு இரண்டாம் தரப்பினரிடம் கேட்டுக்கொண்டாலும், இரு தரப்பினரும் குறைந்தபட்சம் "
            "ஒரு மாதத்திற்கு முன்பாக எழுத்துப்பூர்வமாக அறிவிப்பு வழங்க வேண்டும். இரண்டாம் தரப்பினர் "
            "வீட்டைக் காலி செய்து ஒப்படைக்கும் பொழுது, அன்றைய தினமே, இரண்டாம் தரப்பினர் செலுத்திய "
            "முன்பணத் தொகையிலிருந்து வாடகைப் பாக்கி அல்லது மின்சாரக் கட்டணப் பாக்கி ஏதேனும் இருந்தால், "
            "அவற்றைப் பிடித்தம் செய்துகொண்டு மீதமுள்ள தொகையை முதல் தரப்பினர் இரண்டாம் தரப்பினரிடம் "
            "திருப்பிக் கொடுக்க வேண்டும். வீட்டில் எவ்விதச் சேதமும் இல்லாமல் வீட்டை ஒப்படைப்பது "
            "இரண்டாம் தரப்பினரின் முழுப் பொறுப்பாகும்."
        ),
        "11. வீட்டிற்குள் மது அருந்துதல் மற்றும் சிகரெட் புகைத்தல் ஆகியவை அனுமதிக்கப்படாது.",
    ]

    for clause in clauses_page_3:
        add_styled_paragraph(
            doc,
            clause,
            font_name=font_name,
            size=10.4,
            align=WD_ALIGN_PARAGRAPH.LEFT,
            line_spacing=1.38,
            space_after=11,
            left_indent=0.32,
            first_line_indent=-0.32,
        )

    # Closing recital paragraph
    add_styled_paragraph(
        doc,
        "இவ்வாறு முதல் மற்றும் இரண்டாம் தரப்பினர் மேற்கண்ட நிபந்தனைகளுக்கு மனப்பூர்வமாகச் "
        "சம்மதித்து, கீழ்க்கண்ட சாட்சிகளின் முன்னிலையில் இந்த வாடகை ஒப்பந்தப் பத்திரத்தை எழுதிக்கொண்டனர்.",
        font_name=font_name,
        size=10.5,
        line_spacing=1.28,
        space_before=6,
        space_after=20,
    )

    # Signature Table (borderless 2-column)
    sig_table = doc.add_table(rows=1, cols=2)
    sig_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    sig_table.autofit = False
    remove_table_borders(sig_table)

    for idx, (party, role) in enumerate([
        ("முதல் தரப்பினர்", "(வீட்டு உரிமையாளர்)"),
        ("இரண்டாம் தரப்பினர்", "(வீட்டு வாடகைதாரர்)"),
    ]):
        cell = sig_table.cell(0, idx)
        cell.width = Inches(3.18)
        p = cell.paragraphs[0]
        p.paragraph_format.line_spacing = 1.35
        p.paragraph_format.space_after = Pt(18)
        r1 = p.add_run(f"{party}\n{role}\n")
        r1.font.name = font_name
        r1.font.size = Pt(10.5)
        r1.bold = True
        r2 = p.add_run("கையொப்பம்: ________________")
        r2.font.name = font_name
        r2.font.size = Pt(10.5)

    # Witnesses Section (சாட்சிகள்)
    add_styled_paragraph(
        doc,
        "சாட்சிகள்",
        font_name=font_name,
        size=11,
        bold=True,
        align=WD_ALIGN_PARAGRAPH.LEFT,
        line_spacing=1.2,
        space_before=14,
        space_after=10,
    )

    wit_table = doc.add_table(rows=2, cols=2)
    wit_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    wit_table.autofit = False
    remove_table_borders(wit_table)

    for row_idx in range(2):
        c_left = wit_table.cell(row_idx, 0)
        c_right = wit_table.cell(row_idx, 1)
        c_left.width = Inches(3.4)
        c_right.width = Inches(2.96)

        p_l = c_left.paragraphs[0]
        p_l.paragraph_format.space_after = Pt(10)
        rl = p_l.add_run(f"{row_idx + 1}. பெயர்: ________________________")
        rl.font.name = font_name
        rl.font.size = Pt(10.5)

        p_r = c_right.paragraphs[0]
        p_r.paragraph_format.space_after = Pt(10)
        rr = p_r.add_run("கையொப்பம்: ________________")
        rr.font.name = font_name
        rr.font.size = Pt(10.5)

    doc.save(output_path)
    print(f"Created: {output_path}")


if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "public", "templates")
    os.makedirs(out_dir, exist_ok=True)
    create_tamil_template(os.path.join(out_dir, "rental-agreement-tamil.docx"))
