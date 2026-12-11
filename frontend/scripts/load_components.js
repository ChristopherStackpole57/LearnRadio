/**
 * Represents a generic HtmlComponent defined in /components.
 * HtmlComponents are used for including components defined in component files into
 * a custom element. This creates one source of truth for what repeated UI should look like
 * instead of changes needing to be replicated across every file.
 */
class HtmlComponent extends HTMLElement {
    /**
     * Loads an HTML component from a provided source file path.
     * @param {string} componentPath - The path to the component source file.
     */
    async loadComponent(componentPath) {
        const response = await fetch(componentPath);
        if (!response.ok) {
            throw new Error(
                `Failed to load component: ${componentPath}`
            );
        }

        // Extract parameters passed to element.
        let parameters = {};
        for (const attribute of this.attributes) {
            parameters[attribute.name.toUpperCase()] = attribute.value;
        }

        // Save any HTML that may have been in the custom tag.
        const customInner = this.innerHTML;

        // Load component template and substitute parameters.
        let template = await response.text();
        template = template.replace(
            // Regex:
            // The parameter template is ${PARAM_NAME}
            // \$       Match the '$' literal
            // \{       Match the '{' literal
            // (\w+)    Capture the parameter name
            // \}       Match the '}' literal
            // g        Match globally (every occurence)
            /\$\{(\w+)\}/g,
            (match, parameter) => {
                return parameters[parameter] ?? match;
            }
        );

        // Create a DOM parser to look for a 'children' element.
        const parser = new DOMParser();
        const componentDoc = parser.parseFromString(template, "text/html");
        const childrenElement = componentDoc.querySelector("children");

        // If a 'children' element exists, replace it with a parsed version of the HTML that was given in the original tag.
        if (childrenElement) {
            const childDoc = parser.parseFromString(customInner, "text/html");
            childrenElement.replaceWith(...Array.from(childDoc.body.childNodes));
        }

        // Insert the results.
        this.innerHTML = componentDoc.body.innerHTML;
    }
}

//////////////////////////////////////////////////

/**
 * Represents an equation as defined in /components. 
 */
class EquationText extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/equation-text.html");
    }
}
customElements.define("equation-text", EquationText)

class ImageHolder extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/image-holder.html");
    }
}
customElements.define("image-holder", ImageHolder);

/**
 * Represents the top-level site header defined in /components.
 * The SiteHeader is used for navigating between the various modules of the site. 
 */
class SiteHeader extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/site-header.html");
    }
}
customElements.define("site-header", SiteHeader);

/**
 * Represents a link to an external wikipedia article, defined in /components.
 * The WikiLinks are a convienently way for pointing users to a wiki page about
 * specific topics.
 */
class WikiLink extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/wiki-link.html");
    }
}
customElements.define("wiki-link", WikiLink);

//////////////////////////////////////////////////

class Carousel_CarouselSlide extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/carousel/carousel-slide.html");
    }
}
customElements.define("carousel-slide", Carousel_CarouselSlide);

//////////////////////////////////////////////////

class Quiz_AnswerFitb extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/answer-fitb.html");
    }
}
customElements.define("answer-fitb", Quiz_AnswerFitb);

class Quiz_AnswerRadio extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/answer-radio.html");
    }
}
customElements.define("answer-radio", Quiz_AnswerRadio);

class Quiz_AnswerSata extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/answer-sata.html");
    }
}
customElements.define("answer-sata", Quiz_AnswerSata);

class Quiz_AnswerTf extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/answer-tf.html");
    }
}
customElements.define("answer-tf", Quiz_AnswerTf);

class Quiz_QuizForm extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/quiz-form.html");
    }
}
customElements.define("quiz-form", Quiz_QuizForm);

class Quiz_QuizQuestionInline extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/quiz-question-inline.html");
    }
}
customElements.define("quiz-question-inline", Quiz_QuizQuestionInline);

class Quiz_QuizQuestion extends HtmlComponent {
    connectedCallback() {
        this.ready = this.loadComponent("/components/quiz/quiz-question.html");
    }
}
customElements.define("quiz-question", Quiz_QuizQuestion);