/*! For license information please see daterangepicker.js.LICENSE.txt */ ! function(t, e) {
    if ("function" == typeof define && define.amd) define(["./moment.min", "jquery", "exports", "./encoder"], (function(i, a, s, n) {
        t.qlikdaterangepicker = e(t, s, i, a, n)
    }));
    else if ("undefined" != typeof exports) {
        var i = require("moment"),
            a = "undefined" != typeof window ? window.jQuery : void 0;
        if (!a) try {
            (a = require("jquery")).fn || (a.fn = {})
        } catch (t) {
            if (!a) throw new Error("jQuery dependency not found")
        }
        e(t, exports, i, a, encoder)
    } else t.qlikdaterangepicker = e(t, {}, t.moment || moment, t.jQuery || t.Zepto || t.ender || t.$, t.encoder || encoder)
}(this || {}, (function(t, e, i, a, s) {
    var n = function(t, e, n) {
        if (this.parentEl = "body", this.element = a(t), this.startDate = i().startOf("day"), this.endDate = i().endOf("day"), this.minDate = !1, this.maxDate = !1, this.dateLimit = !1, this.autoApply = !1, this.singleDatePicker = !1, this.showDropdowns = !1, this.showWeekNumbers = !1, this.timePicker = !1, this.timePicker24Hour = !1, this.timePickerIncrement = 1, this.timePickerSeconds = !1, this.linkedCalendars = !0, this.autoUpdateInput = !0, this.ranges = {}, this.opens = "right", this.element.hasClass("pull-right") && (this.opens = "left"), this.drops = e.top, this.element.hasClass("dropup") && (this.drops = "up"), this.buttonClasses = "btn btn-sm", this.applyClass = "btn-success", this.cancelClass = "btn-default", this.locale = {
                format: "MM/DD/YYYY",
                separator: " - ",
                applyLabel: "Apply",
                cancelLabel: "Cancel",
                weekLabel: "W",
                customRangeLabel: "Custom Range",
                daysOfWeek: i.weekdaysMin(),
                monthNames: i.monthsShort(),
                firstDay: i.localeData().firstDayOfWeek()
            }, this.callback = function() {}, this.isShowing = !1, this.leftCalendar = {}, this.rightCalendar = {}, this.preventSelections = !1, "object" == typeof e && null !== e || (e = {}), e = a.extend(this.element.data(), e), error_nodata = "No data available for the range selected. Please select again.", e.id = s.encodeAttr(e.id), "string" != typeof e.template && (e.template = '<div id= "dropDown_' + s.encodeForHTML(e.id) + '" div class="qlik-daterangepicker dropdown-menu" style="display:none"><div class="error_nodata" style="display:none">' + s.encodeForHTML(error_nodata) + '</div><div class="calendar dpleft"><div class="qlik-daterangepicker_input"><input class="input-mini" type="text" name="qlik-daterangepicker_end" value="" /><i class="lui-icon lui-icon--calendar"></i><div class="calendar-time"><div></div><i class="fa fa-clock-o glyphicon glyphicon-time"></i></div></div><div class="calendar-table"></div></div><div class="calendar dpright"><div class="qlik-daterangepicker_input"><input class="input-mini" type="text" name="qlik-daterangepicker_start" value="" /><i class="lui-icon lui-icon--calendar"></i><div class="calendar-time"><div></div><i class="fa fa-clock-o glyphicon glyphicon-time"></i></div></div><div class="calendar-table"></div></div><div class="ranges"><div class="range_inputs"><button class="applyBtn" disabled="disabled" type="button"></button> <button class="cancelBtn" type="button"></button></div></div></div>'), this.parentEl = e.parentEl && a(e.parentEl).length ? a(e.parentEl) : a(this.parentEl), this.container = a(e.template).appendTo(this.parentEl), "object" == typeof e.locale && ("string" == typeof e.locale.format && (this.locale.format = e.locale.format), "string" == typeof e.locale.separator && (this.locale.separator = e.locale.separator), "object" == typeof e.locale.daysOfWeek && (this.locale.daysOfWeek = e.locale.daysOfWeek.slice()), "object" == typeof e.locale.monthNames && (this.locale.monthNames = e.locale.monthNames.slice()), "number" == typeof e.locale.firstDay && (this.locale.firstDay = e.locale.firstDay), "string" == typeof e.locale.applyLabel && (this.locale.applyLabel = e.locale.applyLabel), "string" == typeof e.locale.cancelLabel && (this.locale.cancelLabel = e.locale.cancelLabel), "string" == typeof e.locale.weekLabel && (this.locale.weekLabel = e.locale.weekLabel), "string" == typeof e.locale.customRangeLabel && (this.locale.customRangeLabel = e.locale.customRangeLabel)), "string" == typeof e.startDate && (this.startDate = i(e.startDate, this.locale.format)), "string" == typeof e.endDate && (this.endDate = i(e.endDate, this.locale.format)), "string" == typeof e.minDate && (this.minDate = i(e.minDate, this.locale.format)), "string" == typeof e.maxDate && (this.maxDate = i(e.maxDate, this.locale.format)), "object" == typeof e.startDate && (this.startDate = i(e.startDate)), "object" == typeof e.endDate && (this.endDate = i(e.endDate)), "object" == typeof e.minDate && (this.minDate = i(e.minDate)), "object" == typeof e.maxDate && (this.maxDate = i(e.maxDate)), this.minDate && this.startDate.isBefore(this.minDate) && (this.startDate = this.minDate.clone()), this.maxDate && this.endDate.isAfter(this.maxDate) && (this.endDate = this.maxDate.clone()), "string" == typeof e.applyClass && (this.applyClass = e.applyClass), "string" == typeof e.cancelClass && (this.cancelClass = e.cancelClass), "object" == typeof e.dateLimit && (this.dateLimit = e.dateLimit), "string" == typeof e.opens && (this.opens = e.opens), "string" == typeof e.top && (this.top = e.top), "string" == typeof e.drops && (this.drops = e.drops), "boolean" == typeof e.showWeekNumbers && (this.showWeekNumbers = e.showWeekNumbers), "string" == typeof e.buttonClasses && (this.buttonClasses = e.buttonClasses), "object" == typeof e.buttonClasses && (this.buttonClasses = e.buttonClasses.join(" ")), "boolean" == typeof e.showDropdowns && (this.showDropdowns = e.showDropdowns), "boolean" == typeof e.singleDatePicker && (this.singleDatePicker = e.singleDatePicker, this.singleDatePicker && (this.endDate = this.startDate.clone())), "boolean" == typeof e.timePicker && (this.timePicker = e.timePicker), "boolean" == typeof e.timePickerSeconds && (this.timePickerSeconds = e.timePickerSeconds), "number" == typeof e.timePickerIncrement && (this.timePickerIncrement = e.timePickerIncrement), "boolean" == typeof e.timePicker24Hour && (this.timePicker24Hour = e.timePicker24Hour), "boolean" == typeof e.autoApply && (this.autoApply = e.autoApply), "boolean" == typeof e.autoUpdateInput && (this.autoUpdateInput = e.autoUpdateInput), "boolean" == typeof e.linkedCalendars && (this.linkedCalendars = e.linkedCalendars), "function" == typeof e.isInvalidDate && (this.isInvalidDate = e.isInvalidDate), "function" == typeof e.getClass && (this.getClass = e.getClass), "boolean" == typeof e.preventSelections && (this.preventSelections = e.preventSelections), 0 != this.locale.firstDay)
            for (var r = this.locale.firstDay; r > 0;) this.locale.daysOfWeek.push(this.locale.daysOfWeek.shift()), r--;
        var l, o, h;
        if (void 0 === e.startDate && void 0 === e.endDate && a(this.element).is("input[type=text]")) {
            var d = a(this.element).val(),
                c = d.split(this.locale.separator);
            l = o = null, 2 == c.length ? (l = i(c[0], this.locale.format), o = i(c[1], this.locale.format)) : this.singleDatePicker && "" !== d && (l = i(d, this.locale.format), o = i(d, this.locale.format)), null !== l && null !== o && (this.setStartDate(l), this.setEndDate(o))
        }
        if ("object" == typeof e.ranges) {
            for (h in e.ranges) {
                l = "string" == typeof e.ranges[h][0] ? i(e.ranges[h][0], this.locale.format) : i(e.ranges[h][0]), o = "string" == typeof e.ranges[h][1] ? i(e.ranges[h][1], this.locale.format) : i(e.ranges[h][1]), this.minDate && l.isBefore(this.minDate) && (l = this.minDate.clone());
                var p = this.maxDate;
                this.dateLimit && l.clone().add(this.dateLimit).isAfter(p) && (p = l.clone().add(this.dateLimit)), p && o.isAfter(p) && (o = p.clone());
                var m = this.minDate && o.isBefore(this.minDate) || p && l.isAfter(p),
                    f = document.createElement("textarea");
                f.innerHTML = s.encodeForHTML(h);
                var u = s.encodeForHTML(f.value);
                this.ranges[u] = [l, o, m]
            }
            var k = '<div class="header"></div><ul>';
            for (h in this.ranges) k += this.ranges[h][2] ? '<li class="disabled">' : "<li>", k += h + "</li>";
            k += "</ul>", this.container.find(".ranges").prepend(k)
        }
        "function" == typeof n && (this.callback = n), this.timePicker || (this.startDate = this.startDate.startOf("day"), this.endDate = this.endDate.endOf("day"), this.container.find(".calendar-time").hide()), this.timePicker && this.autoApply && (this.autoApply = !1), this.autoApply && "object" != typeof e.ranges ? this.container.find(".ranges").hide() : this.autoApply && this.container.find(".applyBtn, .cancelBtn").addClass("hide"), this.singleDatePicker && (this.container.addClass("single"), this.container.find(".calendar.dpleft").addClass("single"), this.container.find(".calendar.dpleft").show(), this.container.find(".calendar.dpright").hide(), this.container.find(".qlik-daterangepicker_input input, .qlik-daterangepicker_input i").hide(), this.timePicker || this.container.find(".ranges").hide()), void 0 !== e.ranges || this.singleDatePicker || this.container.addClass("show-calendar"), this.container.addClass("opens" + this.opens), this.container.find(".applyBtn, .cancelBtn").addClass(this.buttonClasses), this.applyClass.length && this.container.find(".applyBtn").addClass(this.applyClass), this.cancelClass.length && this.container.find(".cancelBtn").addClass(this.cancelClass), this.container.find(".applyBtn").html(this.locale.applyLabel), this.container.find(".cancelBtn").html(this.locale.cancelLabel), this.container.find(".calendar").on("click.qlik-daterangepicker", ".prev.available", a.proxy(this.clickPrev, this)).on("click.qlik-daterangepicker", ".next.available", a.proxy(this.clickNext, this)).on("click.qlik-daterangepicker", "td.available", a.proxy(this.clickDate, this)).on("mouseenter.qlik-daterangepicker", "td.available", a.proxy(this.hoverDate, this)).on("mouseleave.qlik-daterangepicker", "td.available", a.proxy(this.updateFormInputs, this)).on("change.qlik-daterangepicker", "select.yearselect", a.proxy(this.monthOrYearChanged, this)).on("change.qlik-daterangepicker", "select.monthselect", a.proxy(this.monthOrYearChanged, this)).on("change.qlik-daterangepicker", "select.hourselect,select.minuteselect,select.secondselect,select.ampmselect", a.proxy(this.timeChanged, this)).on("click.qlik-daterangepicker", ".qlik-daterangepicker_input input", a.proxy(this.showCalendars, this)).on("change.qlik-daterangepicker", ".qlik-daterangepicker_input input", a.proxy(this.formInputsChanged, this)), this.container.find(".ranges").on("click.qlik-daterangepicker", "button.applyBtn", a.proxy(this.clickApply, this)).on("click.qlik-daterangepicker", "button.cancelBtn", a.proxy(this.clickCancel, this)).on("click.qlik-daterangepicker", "li", a.proxy(this.clickRange, this)).on("mouseenter.qlik-daterangepicker", "li", a.proxy(this.hoverRange, this)).on("mouseleave.qlik-daterangepicker", "li", a.proxy(this.updateFormInputs, this)), this.element.is("input") ? this.element.on({
            "click.qlik-daterangepicker": a.proxy(this.show, this),
            "focus.qlik-daterangepicker": a.proxy(this.show, this),
            "keyup.qlik-daterangepicker": a.proxy(this.elementChanged, this),
            "keydown.qlik-daterangepicker": a.proxy(this.keydown, this)
        }) : this.element.on("click.qlik-daterangepicker", a.proxy(this.toggle, this)), this.element.is("input") && !this.singleDatePicker && this.autoUpdateInput ? (this.element.val(this.startDate.format(this.locale.format) + this.locale.separator + this.endDate.format(this.locale.format)), this.element.trigger("change")) : this.element.is("input") && this.autoUpdateInput && (this.element.val(this.startDate.format(this.locale.format)), this.element.trigger("change"))
    };
    return n.prototype = {
        constructor: n,
        setStartDate: function(t) {
            "string" == typeof t && (this.startDate = i(t, this.locale.format)), "object" == typeof t && (this.startDate = i(t)), this.timePicker || (this.startDate = this.startDate.startOf("day")), this.timePicker && this.timePickerIncrement && this.startDate.minute(Math.round(this.startDate.minute() / this.timePickerIncrement) * this.timePickerIncrement), this.minDate && this.startDate.isBefore(this.minDate) && (this.startDate = this.minDate), this.maxDate && this.startDate.isAfter(this.maxDate) && (this.startDate = this.maxDate), this.isShowing || this.updateElement(), this.container.addClass("in-selection"), this.updateMonthsInView()
        },
        setEndDate: function(t) {
            "string" == typeof t && (this.endDate = i(t, this.locale.format)), "object" == typeof t && (this.endDate = i(t)), this.timePicker || (this.endDate = this.endDate.endOf("day")), this.timePicker && this.timePickerIncrement && this.endDate.minute(Math.round(this.endDate.minute() / this.timePickerIncrement) * this.timePickerIncrement), this.endDate.isBefore(this.startDate) && (this.endDate = this.startDate.clone()), this.maxDate && this.maxDate.endOf("day") && this.endDate.isAfter(this.maxDate) && (this.endDate = this.maxDate), this.dateLimit && this.startDate.clone().add(this.dateLimit).isBefore(this.endDate) && (this.endDate = this.startDate.clone().add(this.dateLimit)), this.isShowing || this.updateElement(), this.updateMonthsInView()
        },
        isInvalidDate: function() {
            return !1
        },
        updateView: function() {
            this.timePicker && (this.renderTimePicker("left"), this.renderTimePicker("right"), this.endDate ? this.container.find(".dpright .calendar-time select").removeAttr("disabled").removeClass("disabled") : this.container.find(".dpright .calendar-time select").attr("disabled", "disabled").addClass("disabled")), this.container.find(".calendar.active").removeClass("active"), this.endDate ? this.container.find("input[name=qlik-daterangepicker_start]").closest(".calendar").addClass("active") : this.container.find("input[name=qlik-daterangepicker_end]").closest(".calendar").addClass("active"), this.updateMonthsInView(), this.updateCalendars(), this.updateFormInputs()
        },
		updateMonthsInView: function() {
			if (this.endDate) {
				this.rightCalendar.month = this.startDate.clone().date(2);
				this.leftCalendar.month = this.rightCalendar.month.clone().add(1, "month");
			} else {
				this.leftCalendar.month.format("YYYY-MM") != this.startDate.format("YYYY-MM") &&
				this.rightCalendar.month.format("YYYY-MM") != this.startDate.format("YYYY-MM") &&
				(this.rightCalendar.month = this.startDate.clone().date(2),
				 this.leftCalendar.month = this.startDate.clone().date(2).add(1, "month"))
			}
		},
        updateCalendars: function() {
            var t, e, i, a;
            this.timePicker && (this.endDate ? (t = parseInt(this.container.find(".dpleft .hourselect").val(), 10), e = parseInt(this.container.find(".dpleft .minuteselect").val(), 10), i = this.timePickerSeconds ? parseInt(this.container.find(".dpleft .secondselect").val(), 10) : 0, this.timePicker24Hour || ("PM" === (a = this.container.find(".dpleft .ampmselect").val()) && t < 12 && (t += 12), "AM" === a && 12 === t && (t = 0))) : (t = parseInt(this.container.find(".dpright .hourselect").val(), 10), e = parseInt(this.container.find(".dpright .minuteselect").val(), 10), i = this.timePickerSeconds ? parseInt(this.container.find(".dpright .secondselect").val(), 10) : 0, this.timePicker24Hour || ("PM" === (a = this.container.find(".dpright .ampmselect").val()) && t < 12 && (t += 12), "AM" === a && 12 === t && (t = 0))), this.leftCalendar.month.hour(t).minute(e).second(i), this.rightCalendar.month.hour(t).minute(e).second(i));
            this.renderCalendar("left"), this.renderCalendar("right"), this.showCalendars()
        },
        renderCalendar: function(t) {
            var e, s = (e = "left" == t ? this.leftCalendar : this.rightCalendar).month.month(),
                n = e.month.year(),
                r = e.month.hour(),
                l = e.month.minute(),
                o = e.month.second(),
                h = i([n, s]).daysInMonth(),
                d = i([n, s, 1]),
                c = i([n, s, h]),
                p = i(d).subtract(1, "month").month(),
                m = i(d).subtract(1, "month").year(),
                f = i([m, p]).daysInMonth(),
                u = d.day();
            (e = []).firstDay = d, e.lastDay = c;
            for (var k = 0; k < 6; k++) e[k] = [];
            var D, g = f - u + this.locale.firstDay + 1;
            g > f && (g -= 7), D = u == this.locale.firstDay ? i([n, s, g = 1, 12, l, o]) : i([m, p, g, 12, l, o]), k = 0;
            for (var y = 0, v = 0; k < 42; k++, y++, D = i(D).add(24, "hour")) k > 0 && y % 7 == 0 && (y = 0, v++), e[v][y] = D.clone().hour(r).minute(l).second(o), D.hour(12), this.minDate && e[v][y].format("YYYY-MM-DD") == this.minDate.format("YYYY-MM-DD") && e[v][y].isBefore(this.minDate) && (e[v][y] = this.minDate.clone()), this.maxDate && e[v][y].format("YYYY-MM-DD") == this.maxDate.format("YYYY-MM-DD") && e[v][y].isAfter(this.maxDate) && (e[v][y] = this.maxDate.clone());
            "left" == t ? this.leftCalendar.calendar = e : this.rightCalendar.calendar = e;
            var b = "left" == t ? this.startDate : this.minDate,
                C = this.maxDate,
                Y = ("left" == t ? this.startDate : this.endDate, '<table class="table-condensed">');
            Y += "<thead>", Y += "<tr>", this.showWeekNumbers && (Y += "<th></th>"), this.linkedCalendars && "right" != t ? Y += "<th></th>" : (Y += '<th class="prev ', Y += !b || b.isBefore(e.firstDay) ? "available" : "disabled", Y += '"><button type="button" class="btn btn-default btn-xs" aria-label="Left Align"><i class="lui-icon lui-icon--previous lui-icon--small"></i></button></th>');
            var P = this.locale.monthNames[e[1][1].month()] + e[1][1].format(" YYYY");
            if (this.showDropdowns) {
                for (var w = e[1][1].month(), M = e[1][1].year(), x = C && C.year() || M + 5, q = b && b.year() || M - 50, I = M == q, A = M == x, L = '<select class="monthselect">', S = 0; S < 12; S++)(!I || S >= b.month()) && (!A || S <= C.month()) ? L += "<option value='" + S + "'" + (S === w ? " selected='selected'" : "") + ">" + this.locale.monthNames[S] + "</option>" : L += "<option value='" + S + "'" + (S === w ? " selected='selected'" : "") + " disabled='disabled'>" + this.locale.monthNames[S] + "</option>";
                L += "</select>";
                for (var _ = '<select class="yearselect">', B = q; B <= x; B++) _ += '<option value="' + B + '"' + (B === M ? ' selected="selected"' : "") + ">" + B + "</option>";
                P = L + (_ += "</select>")
            }
            if (Y += '<th colspan="5" class="month">' + P + "</th>", !this.linkedCalendars || "left" == t || this.singleDatePicker ? (Y += '<th class="next ', Y += !C || C.isAfter(e.lastDay) ? "available" : "disabled", Y += '"><button type="button" class="btn btn-default btn-xs" aria-label="Left Align"><i class="lui-icon lui-icon--next lui-icon--small"></i></button></th>') : Y += "<th></th>", Y += "</tr>", Y += "<tr>", this.showWeekNumbers && (Y += '<th class="week">' + this.locale.weekLabel + "</th>"), a.each(this.locale.daysOfWeek, (function(t, e) {
                    Y += "<th>" + e + "</th>"
                })), Y += "</tr>", Y += "</thead>", Y += "<tbody>", null == this.endDate && this.dateLimit) {
                var E = this.startDate.clone().add(this.dateLimit).endOf("day");
                C && !E.isBefore(C) || (C = E)
            }
            for (v = 0; v < 6; v++) {
                for (Y += "<tr>", this.showWeekNumbers && (Y += '<td class="week">' + e[v][0].week() + "</td>"), y = 0; y < 7; y++) {
                    var O = [];
                    e[v][y].month() != e[1][1].month() ? O.push("empty") : (e[v][y].isSame(new Date, "day") && O.push("today"), e[v][y].isoWeekday() > 5 && O.push("weekend"), this.minDate && e[v][y].isBefore(this.minDate, "day") && O.push("off", "disabled"), C && e[v][y].isAfter(C, "day") && O.push("off", "disabled"), this.isInvalidDate(e[v][y]) && O.push("off", "disabled"), this.getClass && O.push(this.getClass(e[v][y])), e[v][y].format("YYYY-MM-DD") == this.startDate.format("YYYY-MM-DD") && O.push("active", "start-date"), null != this.endDate && e[v][y].format("YYYY-MM-DD") == this.endDate.format("YYYY-MM-DD") && O.push("active", "end-date"));
                    var H = "",
                        W = !1;
                    for (k = 0; k < O.length; k++) H += O[k] + " ", ["disabled", "empty"].indexOf(O[k]) > -1 && (W = !0);
                    W || (H += "available"), Y += '<td class="' + H.replace(/^\s+|\s+$/g, "") + '" data-title="r' + v + "c" + y + '">' + e[v][y].date() + "</td>"
                }
                Y += "</tr>"
            }
            Y += "</tbody>", Y += "</table>", this.container.find(".calendar.dp" + t + " .calendar-table").html(Y)
        },
        renderTimePicker: function(t) {
            var e, i, a, s = this.maxDate;
            !this.dateLimit || this.maxDate && !this.startDate.clone().add(this.dateLimit).isAfter(this.maxDate) || (s = this.startDate.clone().add(this.dateLimit)), "left" == t ? (i = this.startDate.clone(), a = this.minDate) : "right" == t && (i = this.endDate ? this.endDate.clone() : this.startDate.clone(), a = this.startDate), e = '<select class="hourselect">';
            for (var n = this.timePicker24Hour ? 0 : 1, r = this.timePicker24Hour ? 23 : 12, l = n; l <= r; l++) {
                var o = l;
                this.timePicker24Hour || (o = i.hour() >= 12 ? 12 == l ? 12 : l + 12 : 12 == l ? 0 : l);
                var h = i.clone().hour(o),
                    d = !1;
                a && h.minute(59).isBefore(a) && (d = !0), s && h.minute(0).isAfter(s) && (d = !0), o != i.hour() || d ? e += d ? '<option value="' + l + '" disabled="disabled" class="disabled">' + l + "</option>" : '<option value="' + l + '">' + l + "</option>" : e += '<option value="' + l + '" selected="selected">' + l + "</option>"
            }
            for (e += "</select> ", e += ': <select class="minuteselect">', l = 0; l < 60; l += this.timePickerIncrement) {
                var c = l < 10 ? "0" + l : l;
                h = i.clone().minute(l), d = !1, a && h.second(59).isBefore(a) && (d = !0), s && h.second(0).isAfter(s) && (d = !0), i.minute() != l || d ? e += d ? '<option value="' + l + '" disabled="disabled" class="disabled">' + c + "</option>" : '<option value="' + l + '">' + c + "</option>" : e += '<option value="' + l + '" selected="selected">' + c + "</option>"
            }
            if (e += "</select> ", this.timePickerSeconds) {
                for (e += ': <select class="secondselect">', l = 0; l < 60; l++) c = l < 10 ? "0" + l : l, h = i.clone().second(l), d = !1, a && h.isBefore(a) && (d = !0), s && h.isAfter(s) && (d = !0), i.second() != l || d ? e += d ? '<option value="' + l + '" disabled="disabled" class="disabled">' + c + "</option>" : '<option value="' + l + '">' + c + "</option>" : e += '<option value="' + l + '" selected="selected">' + c + "</option>";
                e += "</select> "
            }
            if (!this.timePicker24Hour) {
                e += '<select class="ampmselect">';
                var p = "",
                    m = "";
                a && i.clone().hour(12).minute(0).second(0).isBefore(a) && (p = ' disabled="disabled" class="disabled"'), s && i.clone().hour(0).minute(0).second(0).isAfter(s) && (m = ' disabled="disabled" class="disabled"'), i.hour() >= 12 ? e += '<option value="AM"' + p + '>AM</option><option value="PM" selected="selected"' + m + ">PM</option>" : e += '<option value="AM" selected="selected"' + p + '>AM</option><option value="PM"' + m + ">PM</option>", e += "</select>"
            }
            this.container.find(".calendar.dp" + t + " .calendar-time div").html(e)
        },
        updateFormInputs: function() {
            this.container.find("input[name=qlik-daterangepicker_start]").is(":focus") || this.container.find("input[name=qlik-daterangepicker_end]").is(":focus") || (this.container.find("input[name=qlik-daterangepicker_start]").val(this.startDate.format(this.locale.format)), this.endDate && this.endDate._isValid ? this.container.find("input[name=qlik-daterangepicker_end]").val(this.endDate.format(this.locale.format)) : this.container.find("input[name=qlik-daterangepicker_end]").val(""), this.singleDatePicker || this.endDate && (this.startDate.isBefore(this.endDate) || this.startDate.isSame(this.endDate)) ? this.container.find("button.applyBtn").removeAttr("disabled") : this.container.find("button.applyBtn").attr("disabled", "disabled"))
        },
        move: function() {
            var t, e = {
                    top: 0,
                    left: 0
                },
                i = a(window).width();
            this.parentEl.is("body") || (e = {
                top: this.parentEl.offset().top - this.parentEl.scrollTop(),
                left: this.parentEl.offset().left - this.parentEl.scrollLeft()
            }, i = this.parentEl[0].clientWidth + this.parentEl.offset().left), t = "up" == this.drops ? this.element.offset().top - this.container.outerHeight() - e.top : this.element.offset().top + this.element.outerHeight() - e.top, this.container["up" == this.drops ? "addClass" : "removeClass"]("dropup"), "left" == this.opens ? (this.container.css({
                top: t,
                right: i - this.element.offset().left - this.element.outerWidth(),
                left: "auto"
            }), this.container.offset().left < 0 && this.container.css({
                right: "auto",
                left: 9
            })) : "center" == this.opens ? (this.container.css({
                top: t,
                left: this.element.offset().left - e.left + this.element.outerWidth() / 2 - this.container.outerWidth() / 2,
                right: "auto"
            }), this.container.offset().left < 0 && this.container.css({
                right: "auto",
                left: 9
            })) : (this.container.css({
                top: t,
                left: this.element.offset().left - e.left,
                right: "auto"
            }), this.container.offset().left + this.container.outerWidth() > a(window).width() && this.container.css({
                left: "auto",
                right: 0
            }))
        },
        show: function(t) {
            this.isShowing || (this._outsideClickProxy = a.proxy((function(t) {
                this.outsideClick(t)
            }), this), a(document).on("mousedown.qlik-daterangepicker", this._outsideClickProxy).on("touchend.qlik-daterangepicker", this._outsideClickProxy).on("click.qlik-daterangepicker", "[data-toggle=dropdown]", this._outsideClickProxy).on("focusin.qlik-daterangepicker", this._outsideClickProxy), a(window).on("resize.qlik-daterangepicker", a.proxy((function(t) {
                this.move(t)
            }), this)), this.oldStartDate = this.startDate.clone(), this.oldEndDate = this.endDate.clone(), this.updateView(), this.container.show(), this.move(), this.element.trigger("show.qlik-daterangepicker", this), this.isShowing = !0)
        },
        hide: function(t) {
            this.isShowing && (this.endDate || (this.startDate = this.oldStartDate.clone(), this.endDate = this.oldEndDate.clone()), !this.applyClicked && this.startDate.isSame(this.oldStartDate) && this.endDate.isSame(this.oldEndDate) || this.callback(this.startDate, this.endDate, this.chosenLabel), this.updateElement(), a(document).off(".qlik-daterangepicker"), a(window).off(".qlik-daterangepicker"), this.container.removeClass("in-selection"), this.applyClicked = !1, this.container.hide(), this.element.trigger("hide.qlik-daterangepicker", this), this.isShowing = !1)
        },
        toggle: function(t) {
            this.isShowing ? this.hide() : this.show()
        },
        outsideClick: function(t) {
            var e = a(t.target);
            "focusin" == t.type || e.closest(this.element).length || e.closest(this.container).length || e.closest(".calendar-table").length || this.hide()
        },
        showCalendars: function() {
            this.container.addClass("show-calendar"), this.move(), this.element.trigger("showCalendar.qlik-daterangepicker", this)
        },
        hideCalendars: function() {
            this.container.removeClass("show-calendar"), this.element.trigger("hideCalendar.qlik-daterangepicker", this)
        },
        hoverRange: function(t) {
            if (!this.container.find("input[name=qlik-daterangepicker_start]").is(":focus") && !this.container.find("input[name=qlik-daterangepicker_end]").is(":focus")) {
                var e = t.target.innerHTML;
                if (e == this.locale.customRangeLabel) this.updateView();
                else {
                    var i = this.ranges[e];
                    this.container.find("input[name=qlik-daterangepicker_start]").val(i[0].format(this.locale.format)), this.endDate && this.container.find("input[name=qlik-daterangepicker_end]").val(i[1].format(this.locale.format))
                }
            }
        },
        clickRange: function(t) {
            if (!this.preventSelections) {
                var e = t.target.innerHTML;
                if (this.chosenLabel = e, e == this.locale.customRangeLabel) this.showCalendars();
                else {
                    var i = this.ranges[e];
                    this.startDate = i[0], this.endDate = i[1], this.timePicker || (this.startDate.startOf("day"), this.endDate.endOf("day")), this.hideCalendars(), this.clickApply()
                }
            }
        },
		clickPrev: function(t) {
			this.preventSelections || (
				a(t.target).parents(".calendar").hasClass("dpleft")
					? (this.leftCalendar.month.subtract(1, "month"),
					   this.linkedCalendars && this.rightCalendar.month.subtract(1, "month"))
					: (this.rightCalendar.month.subtract(1, "month"),
					   this.linkedCalendars && this.leftCalendar.month.subtract(1, "month")),
				this.updateCalendars())
		},
		clickNext: function(t) {
			this.preventSelections || (
				a(t.target).parents(".calendar").hasClass("dpleft")
					? (this.leftCalendar.month.add(1, "month"),
					   this.linkedCalendars && this.rightCalendar.month.add(1, "month"))
					: (this.rightCalendar.month.add(1, "month"),
					   this.linkedCalendars && this.leftCalendar.month.add(1, "month")),
				this.updateCalendars())
		},
        hoverDate: function(t) {
            if (!this.container.find("input[name=qlik-daterangepicker_start]").is(":focus") && !this.container.find("input[name=qlik-daterangepicker_end]").is(":focus") && a(t.target).hasClass("available")) {
                var e = a(t.target).attr("data-title"),
                    i = e.substr(1, 1),
                    s = e.substr(3, 1),
                    n = a(t.target).parents(".calendar").hasClass("dpleft") ? this.leftCalendar.calendar[i][s] : this.rightCalendar.calendar[i][s];
                this.endDate ? this.container.find("input[name=qlik-daterangepicker_start]").val(n.format(this.locale.format)) : this.container.find("input[name=qlik-daterangepicker_end]").val(n.format(this.locale.format));
                var r = this.leftCalendar,
                    l = this.rightCalendar,
                    o = this.startDate;
                this.endDate || this.container.find(".calendar td").each((function(t, e) {
                    if (!a(e).hasClass("week") && !a(e).hasClass("empty")) {
                        var i = a(e).attr("data-title"),
                            s = i.substr(1, 1),
                            h = i.substr(3, 1),
                            d = a(e).parents(".calendar").hasClass("dpleft") ? r.calendar[s][h] : l.calendar[s][h];
                        d.isAfter(o) && d.isBefore(n) ? a(e).addClass("in-range") : a(e).removeClass("in-range")
                    }
                }))
            }
        },
        clickDate: function(t) {
            if (!this.preventSelections && a(t.target).hasClass("available")) {
                var e = a(t.target).attr("data-title"),
                    i = e.substr(1, 1),
                    s = e.substr(3, 1),
                    n = a(t.target).parents(".calendar"),
                    r = n.hasClass("dpleft") ? this.leftCalendar.calendar[i][s] : this.rightCalendar.calendar[i][s];
                if (this.endDate || r.isBefore(this.startDate)) {
                    if (this.timePicker) {
                        var l = parseInt(this.container.find(".dpleft .hourselect").val(), 10);
                        this.timePicker24Hour || ("PM" === (d = n.find(".ampmselect").val()) && l < 12 && (l += 12), "AM" === d && 12 === l && (l = 0));
                        var o = parseInt(this.container.find(".dpleft .minuteselect").val(), 10),
                            h = this.timePickerSeconds ? parseInt(this.container.find(".dpleft .secondselect").val(), 10) : 0;
                        r = r.clone().hour(l).minute(o).second(h)
                    }
                    this.endDate = null, this.setStartDate(r.clone())
                } else {
                    var d;
                    if (this.timePicker) l = parseInt(this.container.find(".dpright .hourselect").val(), 10), this.timePicker24Hour || ("PM" === (d = this.container.find(".dpright .ampmselect").val()) && l < 12 && (l += 12), "AM" === d && 12 === l && (l = 0)), o = parseInt(this.container.find(".dpright .minuteselect").val(), 10), h = this.timePickerSeconds ? parseInt(this.container.find(".dpright .secondselect").val(), 10) : 0, r = r.clone().hour(l).minute(o).second(h);
                    this.setEndDate(r.clone()), this.autoApply && this.clickApplyNoData(t)
                }
                this.singleDatePicker && (this.setEndDate(this.startDate), this.timePicker || this.clickApplyNoData(t)), this.updateView()
            }
        },
        clickApplyNoData: function(t) {
            this.container.find(".in-range").hasClass("stateO") || this.container.find(".in-range").hasClass("stateA") || this.container.find(".in-range").hasClass("stateX") || this.container.find(".in-range").hasClass("stateS") ? this.clickApply() : this.container.find(".start-date").hasClass("nodata") && a(t.target).hasClass("nodata") ? this.container.find(".error_nodata").css("display", "block") : this.clickApply()
        },
        clickApply: function(t) {
            this.preventSelections || (this.applyClicked = !0, this.hide(), this.element.trigger("apply.qlik-daterangepicker", this))
        },
        clickCancel: function(t) {
            this.preventSelections || (this.startDate = this.oldStartDate, this.endDate = this.oldEndDate, this.hide(), this.element.trigger("cancel.qlik-daterangepicker", this))
        },
        monthOrYearChanged: function(t) {
            var e = a(t.target).closest(".calendar").hasClass("dpleft"),
                i = e ? "left" : "right",
                s = this.container.find(".calendar." + i),
                n = parseInt(s.find(".monthselect").val(), 10),
                r = s.find(".yearselect").val();
            e || (r < this.startDate.year() || r == this.startDate.year() && n < this.startDate.month()) && (n = this.startDate.month(), r = this.startDate.year()), this.minDate && (r < this.minDate.year() || r == this.minDate.year() && n < this.minDate.month()) && (n = this.minDate.month(), r = this.minDate.year()), this.maxDate && (r > this.maxDate.year() || r == this.maxDate.year() && n > this.maxDate.month()) && (n = this.maxDate.month(), r = this.maxDate.year()), e ? (this.leftCalendar.month.month(n).year(r), this.linkedCalendars && (this.rightCalendar.month = this.leftCalendar.month.clone().add(1, "month"))) : (this.rightCalendar.month.month(n).year(r), this.linkedCalendars && (this.leftCalendar.month = this.rightCalendar.month.clone().subtract(1, "month"))), this.updateCalendars()
        },
        timeChanged: function(t) {
            var e = a(t.target).closest(".calendar"),
                i = e.hasClass("dpleft"),
                s = parseInt(e.find(".hourselect").val(), 10),
                n = parseInt(e.find(".minuteselect").val(), 10),
                r = this.timePickerSeconds ? parseInt(e.find(".secondselect").val(), 10) : 0;
            if (!this.timePicker24Hour) {
                var l = e.find(".ampmselect").val();
                "PM" === l && s < 12 && (s += 12), "AM" === l && 12 === s && (s = 0)
            }
            if (i) {
                var o = this.startDate.clone();
                o.hour(s), o.minute(n), o.second(r), this.setStartDate(o), this.singleDatePicker ? this.endDate = this.startDate.clone() : this.endDate && this.endDate.format("YYYY-MM-DD") == o.format("YYYY-MM-DD") && this.endDate.isBefore(o) && this.setEndDate(o.clone())
            } else if (this.endDate) {
                var h = this.endDate.clone();
                h.hour(s), h.minute(n), h.second(r), this.setEndDate(h)
            }
            this.updateCalendars(), this.updateFormInputs(), this.renderTimePicker("left"), this.renderTimePicker("right")
        },
        formInputsChanged: function(t) {
            var e = a(t.target).closest(".calendar").hasClass("dpright"),
                s = i(this.container.find("input[name=qlik-daterangepicker_start]").val(), this.locale.format),
                n = i(this.container.find("input[name=qlik-daterangepicker_end]").val(), this.locale.format);
            s.isValid() && n.isValid() && (e && n.isBefore(s) && (s = n.clone()), this.setStartDate(s), this.setEndDate(n), e ? this.container.find("input[name=qlik-daterangepicker_start]").val(this.startDate.format(this.locale.format)) : this.container.find("input[name=qlik-daterangepicker_end]").val(this.endDate.format(this.locale.format))), this.updateCalendars(), this.timePicker && (this.renderTimePicker("left"), this.renderTimePicker("right"))
        },
        elementChanged: function() {
            if (this.element.is("input") && this.element.val().length && !(this.element.val().length < this.locale.format.length)) {
                var t = this.element.val().split(this.locale.separator),
                    e = null,
                    a = null;
                2 === t.length && (e = i(t[0], this.locale.format), a = i(t[1], this.locale.format)), (this.singleDatePicker || null === e || null === a) && (a = e = i(this.element.val(), this.locale.format)), e.isValid() && a.isValid() && (this.setStartDate(e), this.setEndDate(a), this.updateView())
            }
        },
        keydown: function(t) {
            9 !== t.keyCode && 13 !== t.keyCode || this.hide()
        },
        updateElement: function() {
            this.element.is("input") && !this.singleDatePicker && this.autoUpdateInput ? (this.element.val(this.startDate.format(this.locale.format) + this.locale.separator + this.endDate.format(this.locale.format)), this.element.trigger("change")) : this.element.is("input") && this.autoUpdateInput && (this.element.val(this.startDate.format(this.locale.format)), this.element.trigger("change"))
        },
        remove: function() {
            this.container.remove(), this.element.off(".qlik-daterangepicker"), this.element.removeData()
        }
    }, a.fn.qlikdaterangepicker = function(t, e) {
        return this.each((function() {
            var i = a(this);
            i.data("qlik-daterangepicker") && i.data("qlik-daterangepicker").remove(), i.data("qlik-daterangepicker", new n(i, t, e))
        })), this
    }, n
}));